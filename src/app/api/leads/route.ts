import { randomUUID } from "node:crypto";
import { sendTransactionalMail } from "@/lib/mail/transactional";
import { prisma } from "@/lib/db/client";
import { verifyDemoTurnstile } from "@/lib/demo/turnstile";
import { Prisma } from "@/generated/prisma/client";
import { persistLeadAndNotify, type LeadNotification } from "@/lib/leads/persist-and-notify";
import { submitLeadWithBrief } from "@/lib/leads/submit-with-brief";
import { leadSubmissionRateLimited } from "@/lib/leads/rate-limit";

const allowed = new Set(["business", "contact", "email", "phone", "location", "industry", "social", "clientCount", "clientIndustries", "googleReviewUrl", "googleReviewExcerpt", "consent", "notes", "type"]);
const clean = (v: FormDataEntryValue | null) => typeof v === "string" ? v.trim().slice(0, 2000) : "";

export async function POST(request: Request) {
  const form = await request.formData();
  const locale = clean(form.get("locale")) === "zh" ? "zh" : "en";
  const applyPath = locale === "zh" ? "/zh/apply" : "/apply";
  if (clean(form.get("website"))) return Response.redirect(new URL(`${applyPath}?submitted=1`, request.url), 303);
  const type = clean(form.get("type"));
  if (type !== "shop" && type !== "partner") return new Response("Invalid form type", { status: 400 });
  const token = clean(form.get("cf-turnstile-response"));
  const hostname = new URL(request.url).hostname;
  const verification = await verifyDemoTurnstile(token, hostname, "website_lead");
  if (!verification.ok) return new Response("Please complete the security check and try again.", { status: 400 });
  const values = Object.fromEntries([...allowed].map((key) => [key, clean(form.get(key))]));
  values.platforms = form.getAll("platforms").map(clean).filter(Boolean).join(", ");
  if (!values.business || !values.contact || !values.email || !values.phone || !values.location || (type === "shop" && (!values.industry || !values.platforms || values.consent !== "yes")) || (type === "partner" && !values.clientCount)) return new Response("Please complete the required fields.", { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return new Response("Please enter a valid email.", { status: 400 });
  const remoteIp = request.headers.get("x-real-ip")?.trim() || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  try {
    if (await leadSubmissionRateLimited(remoteIp, values.email)) return new Response("Too many applications. Please try again later.", { status: 429, headers: { "Retry-After": "3600" } });
  } catch (error) {
    console.error("[lead-rate-limit] Unable to apply persistent rate limit", error instanceof Error ? error.message : "unknown");
    return new Response("We’re unable to accept the application right now. Please try again shortly.", { status: 503 });
  }
  const limits: Record<string, number> = { business: 160, contact: 128, email: 254, phone: 40, location: 255, industry: 128, platforms: 255, social: 255, clientCount: 255, clientIndustries: 255, googleReviewUrl: 500, googleReviewExcerpt: 1000, notes: 2000 };
  if (Object.entries(limits).some(([key, max]) => values[key].length > max)) return new Response("One or more fields are too long.", { status: 400 });
  if (values.googleReviewUrl && !/^https?:\/\//i.test(values.googleReviewUrl)) return new Response("Please enter a valid review page link.", { status: 400 });

  const label = type === "shop" ? "Shop experience application" : "Partner introduction request";
  const idempotencyKey = clean(form.get("submissionKey")).slice(0, 64) || randomUUID();
  let createData: Parameters<typeof prisma.websiteLead.create>[0]["data"];
  try {
    const wizardEntry = form.get("wizardBrief");
    const wizardBriefRaw = typeof wizardEntry === "string" ? wizardEntry : "";
    let wizardBrief: Prisma.InputJsonValue | null = null;
    if (wizardBriefRaw) {
      const parsed = JSON.parse(wizardBriefRaw) as Record<string, unknown>;
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || JSON.stringify(parsed).length > 16000) throw new Error("invalid brief");
      wizardBrief = parsed as Prisma.InputJsonValue;
    }
    createData = {
      type: type === "shop" ? "SHOP" : "PARTNER", locale, submissionKey: idempotencyKey,
      leadSource: clean(form.get("leadSource")).slice(0, 128) || null,
      wizardBrief: wizardBrief ?? Prisma.DbNull,
      businessName: values.business, contactName: values.contact,
      industry: (type === "shop" ? values.industry : values.clientIndustries) || null,
      email: values.email, phone: values.phone, location: values.location,
      platforms: values.platforms || null,
      socialOrClientCount: type === "shop" ? values.social || null : values.clientCount || null,
      googleReviewUrl: values.googleReviewUrl || null, googleReviewExcerpt: values.googleReviewExcerpt || null, notes: values.notes || null,
      experienceConfirmed: type === "shop" && values.consent === "yes",
    };
  } catch (error) {
    return new Response("Please review the application details and try again.", { status: 400 });
  }

  const details = Object.entries(values).filter(([key, value]) => key !== "type" && value).map(([key, value]) => `${key}: ${value}`).join("\n");
  const briefText = createData.wizardBrief && createData.wizardBrief !== Prisma.DbNull ? `\n\nIndustry wizard brief:\n${JSON.stringify(createData.wizardBrief, null, 2)}` : "";
  const confirmationText = locale === "zh"
    ? type === "shop"
      ? `您好，${values.contact}：\n\n我们已收到 ${values.business} 的店主体验申请。Eric 会在一个工作日内联系你，确认下一步。体验为 7 天、7 条内容和一次风格确认；后续服务范围与报价会单独沟通。\n\nEric · Postory, Toronto\neric@postory.ca`
      : `您好，${values.contact}：\n\n我们已收到你的 PoStory 合作咨询。Eric 会在一个工作日内联系你，安排介绍并讨论合作方式。\n\nEric · Postory, Toronto\neric@postory.ca`
    : type === "shop"
      ? `Hi ${values.contact},\n\nThanks for telling us about ${values.business}. Eric will review your details and reply within one business day to arrange the next step. Your shop experience is 7 days, includes 7 posts and one style review; any ongoing service quote will be shared one-to-one.\n\nEric · Postory, Toronto\neric@postory.ca`
      : `Hi ${values.contact},\n\nThanks for your interest in partnering with PoStory. Eric will reply within one business day to arrange an introduction and discuss whether our white-label content production fits your clients.\n\nEric · Postory, Toronto\neric@postory.ca`;
  try {
    const notifications: LeadNotification[] = [
      { kind: "operations", to: process.env.LEAD_NOTIFY_EMAIL ?? "eric@postory.ca", subject: `PoStory ${label}: ${values.business.replace(/[\r\n]/g, " ")}`, text: (leadId) => `${label}\nLead ID: ${leadId}\n${details}${briefText}` },
      { kind: "customer", to: values.email, subject: locale === "zh" ? "PoStory 已收到你的申请" : "We received your note — PoStory", text: confirmationText },
    ];
    const result = await persistLeadAndNotify(createData, notifications, {
      createLead: (data) => prisma.$transaction(async (tx) => {
        const briefId = clean(form.get("leadBriefId"));
        return submitLeadWithBrief(data, briefId, {
          findDraft: (id) => tx.leadBrief.findUnique({ where: { id } }),
          createLead: (leadData) => tx.websiteLead.create({ data: leadData as typeof data }),
          markSubmitted: async (id) => { await tx.leadBrief.update({ where: { id }, data: { status: "submitted" } }); },
        });
      }),
      sendMail: sendTransactionalMail,
      markSent: (id, kind) => prisma.websiteLead.update({ where: { id }, data: kind === "operations" ? { operationsNotifiedAt: new Date() } : { customerNotifiedAt: new Date() } }).then(() => undefined),
      recordFailures: (id, failures) => prisma.websiteLead.update({ where: { id }, data: { notificationError: failures.join("; ").slice(0, 2000) } }).then(() => undefined),
      logFailure: (leadId, kind, reason) => console.error("[lead-mail] Transactional email failed", { leadId, kind, reason }),
    });
    if (result.failures.length) return Response.redirect(new URL(`${applyPath}?type=${type}&submitted=1&delivery=failed`, request.url), 303);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") return Response.redirect(new URL(`${applyPath}?type=${type}&submitted=1`, request.url), 303);
    return new Response("We couldn’t save your request. Please email eric@postory.ca.", { status: 503 });
  }
  return Response.redirect(new URL(`${applyPath}?type=${type}&submitted=1`, request.url), 303);
}
