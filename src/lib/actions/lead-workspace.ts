"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdmin, requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { issueResetToken } from "@/lib/db/email-tokens";
import { sendTransactionalMail } from "@/lib/mail/transactional";
import { appUrl } from "@/lib/app-url";
import { parseLeadPostSeeds } from "@/lib/leads/workspace-seed";
import { deleteObject, getObject, leadBriefPhotoKey, putObject } from "@/lib/storage";
import { detectImageMime } from "@/lib/image-mime";
import { processLeadImageJob } from "@/lib/leads/image-job-runner";
import { captionSha256, inspectPublishRaster } from "@/lib/publishing/approved-raster";
import { listConnectedPlatforms } from "@/lib/db/social";
import { getLeadPublishPlatform, getLeadScheduledAt, leadWorkspaceCaption } from "@/lib/leads/publishing-policy";

const text = (value: FormDataEntryValue | null, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function provisionLeadWorkspace(formData: FormData) {
  await requireAdmin();
  const leadId = text(formData.get("leadId"), 64);
  const lead = await prisma.websiteLead.findUnique({ where: { id: leadId }, include: { leadBrief: { include: { photos: true } }, imageJobs: { orderBy: { postIndex: "asc" } } } });
  if (!lead || lead.type !== "SHOP" || lead.productionStatus !== "COPY_REVIEWED" || !lead.copyReviewedAt) return;
  const seeds = parseLeadPostSeeds(lead.productionPlan);
  if (!seeds.length) return;

  let userId = lead.workspaceUserId;
  let newUser = false;
  if (!userId) {
    const existing = await prisma.user.findUnique({ where: { email: lead.email.toLowerCase() }, select: { id: true, role: true, disabled: true, emailVerifiedAt: true } });
    if (existing?.disabled || existing?.role === "ADMIN" || (existing && !existing.emailVerifiedAt)) {
      await prisma.websiteLead.update({ where: { id: lead.id }, data: { workspaceInviteError: "A matching account is disabled, unverified, or has administrator privileges. Verify ownership before linking." } });
      revalidatePath("/admin/website-leads");
      return;
    }
    if (existing) userId = existing.id;
    else {
      const passwordHash = await (await import("bcryptjs")).default.hash(randomBytes(32).toString("base64url"), 10);
      const created = await prisma.user.create({ data: { email: lead.email.toLowerCase(), passwordHash, name: lead.contactName.slice(0, 64), source: "OFFLINE" }, select: { id: true } });
      userId = created.id;
      newUser = true;
    }
  }

  await prisma.$transaction(async (tx) => {
    const profile = await tx.brandProfile.findUnique({ where: { userId: userId! }, select: { shopName: true } });
    if (profile?.shopName && profile.shopName !== lead.businessName) throw new Error("The selected account already belongs to a different shop.");
    await tx.brandProfile.upsert({
      where: { userId: userId! },
      create: { userId: userId!, shopName: lead.businessName.slice(0, 64), phone: lead.phone, address: lead.location },
      update: profile?.shopName ? {} : { shopName: lead.businessName.slice(0, 64), phone: lead.phone, address: lead.location },
    });
    if (!lead.workspaceProvisionedAt) {
      await tx.leadWorkspacePost.createMany({ data: seeds.map((seed, index) => ({ ...seed, leadId: lead.id, imageObjectKey: lead.imageJobs[index]?.status === "DONE" ? lead.imageJobs[index].objectKey : null })) });
      await tx.websiteLead.update({ where: { id: lead.id }, data: { workspaceUserId: userId, workspaceProvisionedAt: new Date(), workspaceInviteError: null } });
    }
  });

  try {
    let resetUrl = "";
    if (newUser) {
      const reset = await issueResetToken(lead.email.toLowerCase());
      if (!reset.ok) throw new Error("account_setup_token_unavailable");
      const url = new URL("/reset-password", appUrl());
      url.searchParams.set("email", lead.email.toLowerCase());
      url.searchParams.set("token", reset.secret);
      resetUrl = url.toString();
    }
    await sendTransactionalMail({
      to: lead.email,
      subject: newUser ? "Set up your PoStory workspace" : "Your PoStory content workspace is ready",
      text: newUser
        ? `Your reviewed 7-post experience is ready in your PoStory workspace. Set a password here: ${resetUrl}\n\nAfter setting your password, sign in with ${lead.email}. You may be asked to verify the email address.\n\nPoStory · Eric`
        : `Your reviewed content workspace is ready. Sign in with ${lead.email} and open My content to review and update your drafts.\n\nPoStory · Eric`,
    });
    await prisma.websiteLead.update({ where: { id: lead.id }, data: { workspaceInviteError: null } });
  } catch (error) {
    await prisma.websiteLead.update({ where: { id: lead.id }, data: { workspaceInviteError: error instanceof Error ? error.message.slice(0, 500) : "workspace_invite_failed" } });
  }
  revalidatePath("/admin/website-leads");
}

export async function uploadLeadWorkspacePhoto(formData: FormData) {
  const user = await requireUser();
  const leadId = text(formData.get("leadId"), 64);
  const productId = text(formData.get("productId"), 80);
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size < 12 || file.size > 10 * 1024 * 1024) return;
  const mime = await detectImageMime(file);
  if (!mime) return;
  const lead = await prisma.websiteLead.findFirst({ where: { id: leadId, workspaceUserId: user.id }, include: { leadBrief: { select: { id: true, wizardBrief: true } } } });
  if (!lead?.leadBrief) return;
  const brief = lead.leadBrief.wizardBrief as { products?: Array<{ id?: string }> };
  if (!brief.products?.some((product) => product.id === productId)) return;
  const bytes = Buffer.from(await file.arrayBuffer());
  const objectKey = leadBriefPhotoKey(lead.leadBrief.id, productId, mime);
  const previous = await prisma.leadBriefPhoto.findUnique({ where: { briefId_productId: { briefId: lead.leadBrief.id, productId } } });
  await putObject(objectKey, bytes);
  await prisma.leadBriefPhoto.upsert({
    where: { briefId_productId: { briefId: lead.leadBrief.id, productId } },
    create: { briefId: lead.leadBrief.id, productId, objectKey, fileName: file.name.slice(0, 255), mime, byteSize: bytes.length },
    update: { objectKey, fileName: file.name.slice(0, 255), mime, byteSize: bytes.length },
  });
  if (previous) await deleteObject(previous.objectKey);
  const productIndex = brief.products.findIndex((product) => product.id === productId);
  if (productIndex >= 0) {
    await prisma.leadProductionImageJob.updateMany({
      where: { leadId: lead.id, postIndex: { in: Array.from({ length: 7 }, (_, index) => index).filter((index) => index % brief.products!.length === productIndex) }, status: "FAILED", error: "approved_product_photo_required" },
      data: { status: "PENDING", attempts: 0, error: null },
    });
  }
  revalidatePath("/my-content");
}

export async function generateLeadPostImage(formData: FormData) {
  await requireAdmin();
  const jobId = text(formData.get("jobId"), 64);
  if (!jobId) return;
  await processLeadImageJob(jobId, { manual: true });
  revalidatePath("/admin/website-leads");
}

export async function saveLeadWorkspacePost(formData: FormData) {
  const user = await requireUser();
  const postId = text(formData.get("postId"), 64);
  const headline = text(formData.get("headline"), 240);
  const copy = text(formData.get("copy"), 8000);
  const callToAction = text(formData.get("callToAction"), 300);
  const date = text(formData.get("date"), 10);
  if (!postId || !headline || !copy || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(`${date}T00:00:00Z`))) return;
  const owned = await prisma.leadWorkspacePost.findFirst({ where: { id: postId, lead: { workspaceUserId: user.id } }, select: { id: true, status: true } });
  if (!owned || owned.status === "APPROVED") return;
  const postDate = new Date(`${date}T00:00:00Z`);
  await prisma.leadWorkspacePost.update({ where: { id: owned.id }, data: { headline, copy, callToAction, date: postDate, scheduledAt: getLeadScheduledAt(postDate), publishError: null } });
  revalidatePath("/my-content");
}

export async function approveLeadWorkspacePost(formData: FormData) {
  const user = await requireUser();
  const postId = text(formData.get("postId"), 64);
  if (!postId) return;
  const post = await prisma.leadWorkspacePost.findFirst({ where: { id: postId, status: "DRAFT", lead: { workspaceUserId: user.id } } });
  if (!post || !post.imageObjectKey) return;
  const scheduledAt = post.scheduledAt ?? getLeadScheduledAt(post.date);
  if (scheduledAt.getTime() <= Date.now() + 60_000) {
    await prisma.leadWorkspacePost.update({ where: { id: post.id }, data: { scheduledAt, publishError: "choose_future_publish_date" } });
    revalidatePath("/my-content");
    return;
  }
  try {
    const image = await getObject(post.imageObjectKey);
    if (!image) return;
    const checked = await inspectPublishRaster(image.bytes);
    const caption = leadWorkspaceCaption(post);
    const platform = getLeadPublishPlatform(post.platform);
    const connected = platform ? await listConnectedPlatforms(user.id) : [];
    const autoPublish = Boolean(platform && connected.includes(platform));
    await prisma.leadWorkspacePost.updateMany({
      where: { id: post.id, status: "DRAFT", lead: { workspaceUserId: user.id } },
      data: {
        status: autoPublish ? "APPROVED" : "APPROVED_MANUAL",
        scheduledAt,
        approvedImageSha256: checked.sha256,
        approvedCaptionSha256: captionSha256(caption),
        approvedAt: new Date(),
        publishError: autoPublish ? null : platform ? "connect_social_account_before_scheduled_date" : "platform_requires_manual_publishing",
        publishStatus: null,
        publishAttempts: 0,
      },
    });
  } catch (error) {
    console.error("Lead workspace post approval failed", error);
    return;
  }
  revalidatePath("/my-content");
}

export async function reopenLeadWorkspacePost(formData: FormData) {
  const user = await requireUser();
  const postId = text(formData.get("postId"), 64);
  if (!postId) return;
  await prisma.leadWorkspacePost.updateMany({
    where: { id: postId, status: "APPROVED_MANUAL", lead: { workspaceUserId: user.id } },
    data: { status: "DRAFT", approvedImageSha256: null, approvedCaptionSha256: null, approvedAt: null, publishStatus: null, publishError: null, publishAttempts: 0 },
  });
  revalidatePath("/my-content");
}
