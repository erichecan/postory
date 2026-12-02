"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/client";
import { requireAdmin } from "@/lib/auth/session";
import { getVerticalConfig } from "@/lib/verticals/config";
import { sendTransactionalMail } from "@/lib/mail/transactional";
import { getPublicYearPreview } from "@/lib/db/calendar";
import type { Industry } from "@/generated/prisma/client";
import { findUnsupportedCopyClaims } from "@/lib/leads/fact-check";

type WizardBrief = {
  verticalSlug?: string; vertical?: string; goal?: string; business?: string; location?: string; currency?: string;
  wantsPromotion?: boolean; promotionType?: string; promotionDetails?: string; promotionStart?: string; promotionEnd?: string;
  promotionFactsConfirmed?: string[]; products?: Array<{ name?: string; price?: string; promotionalPrice?: string; facts?: string }>;
  startDate?: string; endDate?: string; channels?: string[];
};

function string(value: unknown, max = 500) { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
function dateOnly(value: string) { return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(`${value}T00:00:00Z`)); }

export async function generateLeadExperience(formData: FormData) {
  await requireAdmin();
  const id = string(formData.get("leadId"), 64);
  const lead = await prisma.websiteLead.findUnique({ where: { id }, include: { imageJobs: { select: { status: true } } } });
  if (!lead || lead.type !== "SHOP" || lead.workspaceProvisionedAt || lead.imageJobs.some((job) => job.status === "DONE") || !lead.wizardBrief || typeof lead.wizardBrief !== "object" || Array.isArray(lead.wizardBrief)) return;
  const brief = lead.wizardBrief as WizardBrief;
  const vertical = getVerticalConfig(string(brief.verticalSlug, 32));
  const goal = vertical?.goals.find((item) => item.id === brief.goal);
  const products = Array.isArray(brief.products) ? brief.products.slice(0, 10).filter((item) => string(item.name, 120)).map((item) => ({
    name: string(item.name, 120),
    price: item.price ? `${string(brief.currency, 8)} ${string(item.price, 40)}` : "",
    promotionalPrice: item.promotionalPrice ? `${string(brief.currency, 8)} ${string(item.promotionalPrice, 40)}` : "",
    facts: string(item.facts, 500),
  })) : [];
  const channels = Array.isArray(brief.channels) ? [...new Set(brief.channels.filter((item): item is string => ["Instagram", "Facebook", "TikTok", "小红书"].includes(item)))].slice(0, 4) : [];
  const missingFacts: string[] = [];
  if (!vertical) missingFacts.push("industry");
  if (!goal) missingFacts.push("marketing goal");
  if (!string(brief.business, 120)) missingFacts.push("business name");
  if (!string(brief.location, 160)) missingFacts.push("service location");
  if (!products.length) missingFacts.push("at least one product or service");
  if (!channels.length) missingFacts.push("at least one publishing platform");
  if (missingFacts.length) {
    await prisma.websiteLead.update({ where: { id }, data: { productionStatus: "NEEDS_FACTS", productionError: "Missing or invalid wizard facts: " + missingFacts.join(", ") + ". Ask the applicant to confirm these before generating the experience." } });
    revalidatePath("/admin/website-leads");
    return;
  }
  if (!vertical || !goal) return;

  const now = new Date();
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())).toISOString().slice(0, 10);
  const requestedStart = dateOnly(string(brief.startDate, 10)) && string(brief.startDate, 10) >= today ? string(brief.startDate, 10) : today;
  const requestedEnd = dateOnly(string(brief.endDate, 10)) && string(brief.endDate, 10) >= requestedStart ? string(brief.endDate, 10) : requestedStart;
  const startMs = Date.parse(`${requestedStart}T00:00:00Z`);
  const endMs = Date.parse(`${requestedEnd}T00:00:00Z`);
  const requestedSpanDays = Math.floor((endMs - startMs) / 86_400_000);
  if (requestedSpanDays > 365) {
    await prisma.websiteLead.update({ where: { id }, data: { productionStatus: "NEEDS_FACTS", productionError: "The requested campaign period is longer than one year. Confirm a shorter planning window before generating the experience." } });
    revalidatePath("/admin/website-leads");
    return;
  }
  const spanDays = Math.max(6, requestedSpanDays);
  const dates = Array.from({ length: 7 }, (_, index) => ({
    date: new Date(startMs + Math.round(spanDays * index / 6) * 86_400_000).toISOString().slice(0, 10),
    platform: channels[index % channels.length],
  }));

  let promotionId: string | undefined;
  let offer = "不做促销；只围绕向导中填写的商品和经营目标进行介绍。";
  let verifiedPromotionFacts: Record<string, string> = {};
  if (brief.wantsPromotion) {
    const promotion = vertical.promotions.find((item) => item.label === brief.promotionType);
    const confirmed = new Set(Array.isArray(brief.promotionFactsConfirmed) ? brief.promotionFactsConfirmed : []);
    const start = string(brief.promotionStart, 10);
    const end = string(brief.promotionEnd, 10);
    const promotionIsComplete = promotion
      && promotion.requiredFacts.every((fact) => confirmed.has(fact))
      && string(brief.promotionDetails, 600)
      && dateOnly(start) && dateOnly(end) && end >= start;
    if (!promotionIsComplete || !promotion) {
      await prisma.websiteLead.update({ where: { id }, data: { productionStatus: "NEEDS_FACTS", productionError: "Promotion facts, dates, or terms are incomplete. Ask the applicant to confirm them before generating promotional content." } });
      revalidatePath("/admin/website-leads");
      return;
    }
    promotionId = promotion.id;
    offer = `${promotion.label}。有效期：${start} 至 ${end}。商家填写的活动规则：${string(brief.promotionDetails, 600)}`;
    verifiedPromotionFacts = Object.fromEntries(promotion.requiredFacts.map((fact) => [fact, "商家在行业向导中逐项确认"]));
  }
  const productionProducts = products.map((product) => ({ ...product, promotionalPrice: promotionId ? product.promotionalPrice : "" }));

  const calendarIndustry: Partial<Record<string, Industry>> = {
    sushi: "FOOD_TAKEAWAY",
    nails: "BEAUTY_HAIR",
    fitness: "FITNESS",
  };
  const mappedCalendarIndustry = calendarIndustry[vertical.slug];
  let calendarPreview: Awaited<ReturnType<typeof getPublicYearPreview>> = [];
  let calendarLookupFailed = false;
  try {
    if (mappedCalendarIndustry) calendarPreview = await getPublicYearPreview(mappedCalendarIndustry, "CA");
  } catch {
    calendarLookupFailed = true;
  }
  const calendarNotes = calendarPreview
    .filter((month) => month.yearMonth >= requestedStart.slice(0, 7) && month.yearMonth <= requestedEnd.slice(0, 7))
    .map((month) => `${month.yearMonth}: ${month.eventName ?? month.campaignName}`)
    .filter((line) => !line.endsWith(": null"));
  const monthNumbers = new Set<number>();
  for (let month = new Date(Date.UTC(Number(requestedStart.slice(0, 4)), Number(requestedStart.slice(5, 7)) - 1, 1)); month <= new Date(Date.UTC(Number(requestedEnd.slice(0, 4)), Number(requestedEnd.slice(5, 7)) - 1, 1)); month.setUTCMonth(month.getUTCMonth() + 1)) {
    monthNumbers.add(month.getUTCMonth() + 1);
  }
  const verticalTopics = (vertical.seasonalTopics ?? [])
    .filter((item) => item.months.some((month) => monthNumbers.has(month)))
    .map((item) => `Seasonal idea: ${item.topic}`);
  const allCalendarNotes = [...calendarNotes, ...verticalTopics];
  const seasonalContext = allCalendarNotes.length
    ? `\nCurated calendar topics overlapping the requested period (ideas only; do not invent offers or claim a promotion):\n${allCalendarNotes.join("\n")}${calendarLookupFailed ? "\nThe database calendar lookup failed; any listed seasonal topics above are static editorial suggestions, not verified calendar events." : ""}`
    : calendarLookupFailed
      ? "\nThe curated calendar could not be read. Do not invent or infer a holiday or event."
      : "\nNo curated calendar event is mapped to this industry and period. Do not invent a holiday or event.";

  const claimed = await prisma.websiteLead.updateMany({ where: { id, productionStatus: { not: "GENERATING" } }, data: { productionStatus: "GENERATING", productionError: null } });
  if (claimed.count !== 1) return;
  try {
    const requestHeaders = await headers();
    const requestHost = requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim() || requestHeaders.get("host");
    if (!requestHost) throw new Error("request_host_unavailable");
    const protocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim() || (requestHost.startsWith("localhost") ? "http" : "https");
    const origin = new URL(process.env.APP_URL || `${protocol}://${requestHost}`).origin;
    const response = await fetch(new URL("/api/marketing-calendar", origin), {
      method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, cache: "no-store", signal: AbortSignal.timeout(240_000),
      body: JSON.stringify({ verticalSlug: vertical.slug, industry: vertical.industry, businessName: string(brief.business, 120), location: string(brief.location, 160), audience: `门店服务地区内的潜在顾客（${string(brief.location, 160)}）`, goal: goal.title, goalId: goal.id, offer, promotionId, verifiedPromotionFacts, notes: `这是体验期内容草稿。只使用申请人提交并确认的资料；不得增加未经确认的价格、折扣、营业时间、资质、评价或效果承诺。所有内容发布前须由运营人员核对，并由客户确认。${lead.googleReviewExcerpt ? `\n以下评价原文由申请人提交，只有逐字引用或忠实摘述才可使用，不得改写为评分、结果承诺或普遍结论：\n${lead.googleReviewExcerpt}` : "\n申请人未提供可引用评价原文，不得生成口碑内容。"}${seasonalContext}`, products: productionProducts, platforms: channels, dates }),
    });
    const result = await response.json() as { ok?: boolean; posts?: unknown; reason?: string };
    if (!response.ok || !Array.isArray(result.posts) || result.posts.length !== 7) throw new Error(string(result.reason, 80) || `generation_http_${response.status}`);
    const sourceFacts = [lead.businessName, lead.location, lead.industry ?? "", ...productionProducts.flatMap((item) => [item.name, item.price, item.promotionalPrice, item.facts]), promotionId ? offer : "", lead.googleReviewExcerpt ?? ""];
    const sourceReferences = { instagramDestination: lead.socialOrClientCount, googleReviewPage: lead.googleReviewUrl };
    const posts = result.posts.map((value) => {
      const post = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
      const texts = [post.headline, post.objective, post.copy, post.callToAction, post.visualDirection].filter((item): item is string => typeof item === "string");
      const findings = findUnsupportedCopyClaims(texts, sourceFacts);
      return { ...post, sourceReferences, factCheck: { status: findings.length ? "needs_human_review" : "clear", findings } };
    });
    await prisma.$transaction(async (tx) => {
      await tx.leadProductionImageJob.deleteMany({ where: { leadId: id } });
      await tx.leadProductionImageJob.createMany({ data: posts.map((_, postIndex) => ({ leadId: id, postIndex, status: "PENDING" })) });
      await tx.websiteLead.update({ where: { id }, data: { productionPlan: posts as Prisma.InputJsonValue, productionStatus: "DRAFT_READY", productionGeneratedAt: new Date(), productionError: null, copyReviewedAt: null, workspaceProvisionedAt: null, workspaceUserId: null } });
      await tx.leadWorkspacePost.deleteMany({ where: { leadId: id } });
    });
  } catch (error) {
    await prisma.websiteLead.update({ where: { id }, data: { productionStatus: "GENERATION_FAILED", productionError: string(error instanceof Error ? error.message : "generation_failed", 500) } });
  }
  revalidatePath("/admin/website-leads");
}

export async function markLeadCopyReviewed(formData: FormData) {
  await requireAdmin();
  const id = string(formData.get("leadId"), 64);
  if (formData.get("confirmedFacts") !== "yes" || formData.get("checkedClaims") !== "yes") return;
  const lead = await prisma.websiteLead.findUnique({ where: { id }, select: { productionPlan: true } });
  const posts = Array.isArray(lead?.productionPlan) ? lead.productionPlan : [];
  if (!posts.length || posts.some((entry) => !entry || typeof entry !== "object" || Array.isArray(entry) || ((entry as Record<string, unknown>).factCheck as { status?: unknown } | undefined)?.status !== "clear")) return;
  await prisma.websiteLead.updateMany({ where: { id, productionStatus: "DRAFT_READY" }, data: { productionStatus: "COPY_REVIEWED", copyReviewedAt: new Date() } });
  revalidatePath("/admin/website-leads");
}

export async function reviseLeadProductionPost(formData: FormData) {
  await requireAdmin();
  const id = string(formData.get("leadId"), 64);
  const index = Number(formData.get("postIndex"));
  const headline = string(formData.get("headline"), 240);
  const copy = string(formData.get("copy"), 8000);
  if (!Number.isInteger(index) || index < 0 || !headline || !copy) return;
  const lead = await prisma.websiteLead.findUnique({ where: { id }, select: { productionPlan: true, wizardBrief: true, productionStatus: true } });
  if (!lead || lead.productionStatus !== "DRAFT_READY" || !Array.isArray(lead.productionPlan) || index >= lead.productionPlan.length) return;
  const items = lead.productionPlan.slice();
  const raw = items[index];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return;
  const post = raw as Record<string, unknown>;
  const brief = lead.wizardBrief && typeof lead.wizardBrief === "object" && !Array.isArray(lead.wizardBrief) ? lead.wizardBrief as WizardBrief : {};
  const productFacts = (brief.products ?? []).flatMap((item) => [string(item.name, 120), string(item.price, 40) ? `${string(brief.currency, 8)} ${string(item.price, 40)}` : "", string(item.promotionalPrice, 40) ? `${string(brief.currency, 8)} ${string(item.promotionalPrice, 40)}` : "", string(item.facts, 500)]);
  const findings = findUnsupportedCopyClaims([headline, copy, post.callToAction, post.visualDirection].filter((value): value is string => typeof value === "string"), [string(brief.business, 120), string(brief.location, 160), ...productFacts, brief.wantsPromotion ? string(brief.promotionDetails, 600) : ""]);
  items[index] = { ...post, headline, copy, factCheck: { status: findings.length ? "needs_human_review" : "clear", findings } };
  await prisma.websiteLead.update({ where: { id }, data: { productionPlan: items as Prisma.InputJsonValue } });
  revalidatePath("/admin/website-leads");
}

export async function retryLeadNotifications(formData: FormData) {
  await requireAdmin();
  const id = string(formData.get("leadId"), 64);
  const lead = await prisma.websiteLead.findUnique({ where: { id } });
  if (!lead) return;

  const failures: string[] = [];
  if (!lead.operationsNotifiedAt) {
    try {
      await sendTransactionalMail({
        to: process.env.LEAD_NOTIFY_EMAIL ?? "eric@postory.ca",
        subject: `PoStory application: ${lead.businessName.replace(/[\r\n]/g, " ")}`,
        text: `Lead ID: ${lead.id}\nType: ${lead.type}\nBusiness: ${lead.businessName}\nContact: ${lead.contactName}\nEmail: ${lead.email}\nPhone: ${lead.phone}\nIndustry: ${lead.industry ?? ""}\nLocation: ${lead.location}\nPlatforms: ${lead.platforms ?? ""}\nSource: ${lead.leadSource ?? ""}\nNotes: ${lead.notes ?? ""}\nWizard brief: ${lead.wizardBrief ? JSON.stringify(lead.wizardBrief, null, 2) : "not provided"}`,
      });
      await prisma.websiteLead.update({ where: { id }, data: { operationsNotifiedAt: new Date() } });
    } catch (error) {
      failures.push(`operations: ${string(error instanceof Error ? error.message : "send failed", 500)}`);
    }
  }

  if (!lead.customerNotifiedAt) {
    try {
      await sendTransactionalMail({
        to: lead.email,
        subject: lead.locale === "zh" ? "PoStory 已收到你的申请" : "We received your note — PoStory",
        text: lead.locale === "zh"
          ? lead.type === "SHOP"
            ? `您好，${lead.contactName}：\n\n我们已收到你的店主体验申请。Eric 会在一个工作日内联系你，确认下一步。体验为 7 天、7 条内容和一次风格确认；后续服务范围与报价会单独沟通。\n\nEric · Postory, Toronto\neric@postory.ca`
            : `您好，${lead.contactName}：\n\n我们已收到你的 PoStory 合作咨询。Eric 会在一个工作日内联系你，安排介绍并讨论合作方式。\n\nEric · Postory, Toronto\neric@postory.ca`
          : lead.type === "SHOP"
            ? `Hi ${lead.contactName},\n\nThanks for applying for a PoStory shop experience. Eric will reply within one business day. The experience is 7 days, includes 7 posts and one style review; any ongoing service quote will be shared one-to-one.\n\nEric · Postory, Toronto\neric@postory.ca`
            : `Hi ${lead.contactName},\n\nThanks for your interest in partnering with PoStory. Eric will reply within one business day to arrange an introduction.\n\nEric · Postory, Toronto\neric@postory.ca`,
      });
      await prisma.websiteLead.update({ where: { id }, data: { customerNotifiedAt: new Date() } });
    } catch (error) {
      failures.push(`customer: ${string(error instanceof Error ? error.message : "send failed", 500)}`);
    }
  }

  await prisma.websiteLead.update({
    where: { id },
    data: { notificationError: failures.length ? failures.join("; ").slice(0, 2000) : null },
  });
  revalidatePath("/admin/website-leads");
}
