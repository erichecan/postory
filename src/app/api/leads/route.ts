import { randomUUID } from "node:crypto";
import { sendMail } from "@/lib/mail";
import { prisma } from "@/lib/db/client";
import { verifyDemoTurnstile } from "@/lib/demo/turnstile";
import { Prisma } from "@/generated/prisma/client";

const allowed = new Set(["business", "contact", "email", "phone", "location", "industry", "social", "clientCount", "clientIndustries", "googleReviewUrl", "consent", "notes", "type"]);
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
  const limits: Record<string, number> = { business: 160, contact: 128, email: 254, phone: 40, location: 255, industry: 128, platforms: 255, social: 255, clientCount: 255, clientIndustries: 255, googleReviewUrl: 500, notes: 2000 };
  if (Object.entries(limits).some(([key, max]) => values[key].length > max)) return new Response("One or more fields are too long.", { status: 400 });
  if (values.googleReviewUrl && !/^https?:\/\//i.test(values.googleReviewUrl)) return new Response("Please enter a valid review page link.", { status: 400 });

  const label = type === "shop" ? "Shop experience application" : "Partner introduction request";
  const idempotencyKey = clean(form.get("submissionKey")).slice(0, 64) || randomUUID();
  let lead: Awaited<ReturnType<typeof prisma.websiteLead.create>>;
  try {
    const wizardEntry = form.get("wizardBrief");
    const wizardBriefRaw = typeof wizardEntry === "string" ? wizardEntry : "";
    let wizardBrief: Prisma.InputJsonValue | null = null;
    if (wizardBriefRaw) {
      const parsed = JSON.parse(wizardBriefRaw) as Record<string, unknown>;
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || JSON.stringify(parsed).length > 16000) throw new Error("invalid brief");
      wizardBrief = parsed as Prisma.InputJsonValue;
    }
    lead = await prisma.websiteLead.create({ data: {
      type: type === "shop" ? "SHOP" : "PARTNER", locale, submissionKey: idempotencyKey,
      leadSource: clean(form.get("leadSource")).slice(0, 128) || null,
      wizardBrief: wizardBrief ?? Prisma.DbNull,
      businessName: values.business, contactName: values.contact,
      industry: (type === "shop" ? values.industry : values.clientIndustries) || null,
      email: values.email, phone: values.phone, location: values.location,
      platforms: values.platforms || null,
      socialOrClientCount: type === "shop" ? values.social || null : values.clientCount || null,
      googleReviewUrl: values.googleReviewUrl || null, notes: values.notes || null,
      experienceConfirmed: type === "shop" && values.consent === "yes",
    } });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return Response.redirect(new URL(`${applyPath}?type=${type}&submitted=1`, request.url), 303);
    }
    return new Response("We couldn’t save your request. Please email eric@postory.ca.", { status: 503 });
  }

  const details = Object.entries(values).filter(([key, value]) => key !== "type" && value).map(([key, value]) => `${key}: ${value}`).join("\n");
  const briefText = lead.wizardBrief ? `\n\nIndustry wizard brief:\n${JSON.stringify(lead.wizardBrief, null, 2)}` : "";
  const confirmationText = locale === "zh"
    ? type === "shop"
      ? `您好，${values.contact}：\n\n我们已收到 ${values.business} 的店主体验申请。Eric 会在一个工作日内联系你，确认下一步。体验为 7 天、7 条内容和一次风格确认；后续服务范围与报价会单独沟通。\n\nEric · Postory, Toronto\neric@postory.ca`
      : `您好，${values.contact}：\n\n我们已收到你的 PoStory 合作咨询。Eric 会在一个工作日内联系你，安排介绍并讨论合作方式。\n\nEric · Postory, Toronto\neric@postory.ca`
    : type === "shop"
      ? `Hi ${values.contact},\n\nThanks for telling us about ${values.business}. Eric will review your details and reply within one business day to arrange the next step. Your shop experience is 7 days, includes 7 posts and one style review; any ongoing service quote will be shared one-to-one.\n\nEric · Postory, Toronto\neric@postory.ca`
      : `Hi ${values.contact},\n\nThanks for your interest in partnering with PoStory. Eric will reply within one business day to arrange an introduction and discuss whether our white-label content production fits your clients.\n\nEric · Postory, Toronto\neric@postory.ca`;
  const failures: string[] = [];
  try {
    await sendMail({ to: process.env.LEAD_NOTIFY_EMAIL ?? "eric@postory.ca", subject: `PoStory ${label}: ${values.business.replace(/[\r\n]/g, " ")}`, text: `${label}\nLead ID: ${lead.id}\n${details}${briefText}` });
    await prisma.websiteLead.update({ where: { id: lead.id }, data: { operationsNotifiedAt: new Date() } });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "send failed";
    console.error("[lead-mail] Operations notification failed", { leadId: lead.id, reason });
    failures.push(`ops: ${reason}`);
  }
  try {
    await sendMail({ to: values.email, subject: locale === "zh" ? "PoStory 已收到你的申请" : "We received your note — PoStory", text: confirmationText });
    await prisma.websiteLead.update({ where: { id: lead.id }, data: { customerNotifiedAt: new Date() } });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "send failed";
    console.error("[lead-mail] Customer confirmation failed", { leadId: lead.id, reason });
    failures.push(`customer: ${reason}`);
  }
  if (failures.length) {
    await prisma.websiteLead.update({ where: { id: lead.id }, data: { notificationError: failures.join("; ").slice(0, 2000) } }).catch(() => undefined);
    return Response.redirect(new URL(`${applyPath}?type=${type}&submitted=1`, request.url), 303);
  }
  return Response.redirect(new URL(`${applyPath}?type=${type}&submitted=1`, request.url), 303);
}
