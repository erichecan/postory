import "server-only";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db/client";
import { appUrl } from "@/lib/app-url";
import { getObject } from "@/lib/storage";
import { inspectPublishRaster, requireExactApproval } from "@/lib/publishing/approved-raster";
import { syncConnectedAccountsFromAyrshare } from "@/lib/db/social";
import { publishNowToAyrshare } from "@/lib/db/ayrshare-publish";
import { getLeadPublishPlatform, leadWorkspaceCaption } from "@/lib/leads/publishing-policy";
import { createLeadPublishMediaToken } from "@/lib/leads/publish-media-token";

export async function processNextLeadWorkspacePublication() {
  const now = new Date();
  // A worker may be terminated after claiming a post. Never republish an
  // ambiguous provider request automatically; surface it for manual review.
  await prisma.leadWorkspacePost.updateMany({
    where: { status: "PUBLISHING", updatedAt: { lt: new Date(now.getTime() - 15 * 60_000) } },
    data: { status: "FAILED", publishStatus: "FAILED", publishError: "publication_worker_stalled_manual_review" },
  });
  const candidates = await prisma.leadWorkspacePost.findMany({
    where: { status: "APPROVED", scheduledAt: { lte: now }, approvedAt: { not: null }, approvedImageSha256: { not: null }, approvedCaptionSha256: { not: null } },
    orderBy: [{ scheduledAt: "asc" }, { createdAt: "asc" }],
    take: 10,
    include: { lead: { select: { workspaceUserId: true } } },
  });

  for (const candidate of candidates) {
    if (!candidate.lead.workspaceUserId) continue;
    const platform = getLeadPublishPlatform(candidate.platform);
    if (!platform) {
      await prisma.leadWorkspacePost.updateMany({ where: { id: candidate.id, status: "APPROVED" }, data: { status: "APPROVED_MANUAL", publishError: "platform_requires_manual_publishing" } });
      continue;
    }

    const claimed = await prisma.leadWorkspacePost.updateMany({
      where: { id: candidate.id, status: "APPROVED", scheduledAt: { lte: now }, publishAttempts: 0 },
      data: { status: "PUBLISHING", publishAttempts: { increment: 1 }, publishError: null, publishStatus: "PENDING" },
    });
    if (claimed.count !== 1) continue;

    try {
      const image = candidate.imageObjectKey ? await getObject(candidate.imageObjectKey) : null;
      if (!image) throw new Error("approved_image_missing");
      const checked = await inspectPublishRaster(image.bytes);
      const caption = leadWorkspaceCaption(candidate);
      requireExactApproval({
        expectedImageSha: candidate.approvedImageSha256,
        actualImageSha: checked.sha256,
        expectedCaptionSha: candidate.approvedCaptionSha256,
        actualCaption: caption,
        approvedAt: candidate.approvedAt,
      });

      const connected = await syncConnectedAccountsFromAyrshare(candidate.lead.workspaceUserId);
      if (!connected.includes(platform)) {
        await prisma.leadWorkspacePost.update({ where: { id: candidate.id }, data: { status: "APPROVED_MANUAL", publishStatus: null, publishError: "social_account_not_connected_at_schedule" } });
        revalidatePath("/my-content");
        return { processed: true, postId: candidate.id, result: "manual" };
      }

      const authSecret = process.env.AUTH_SECRET;
      if (!authSecret) throw new Error("publish_media_signing_unavailable");
      const token = createLeadPublishMediaToken(candidate.id, authSecret);
      const mediaUrl = new URL(`/api/lead-publication-media/${encodeURIComponent(candidate.id)}`, appUrl());
      mediaUrl.searchParams.set("exp", String(token.expires));
      mediaUrl.searchParams.set("sig", token.sig);
      const outcome = await publishNowToAyrshare({ userId: candidate.lead.workspaceUserId, caption, mediaUrl: mediaUrl.toString(), platforms: [platform] });
      const succeeded = outcome.publishStatus === "SUCCESS";
      await prisma.leadWorkspacePost.update({ where: { id: candidate.id }, data: {
        status: succeeded ? "PUBLISHED" : "FAILED",
        publishStatus: outcome.publishStatus,
        publishError: outcome.publishError,
        providerPostId: outcome.ayrsharePostId ?? null,
        publishedAt: succeeded ? new Date() : null,
      } });
      revalidatePath("/my-content");
      return { processed: true, postId: candidate.id, result: succeeded ? "published" : "failed" };
    } catch (error) {
      await prisma.leadWorkspacePost.update({ where: { id: candidate.id }, data: {
        status: "FAILED",
        publishStatus: "FAILED",
        publishError: error instanceof Error ? error.message.slice(0, 500) : "publish_failed",
      } });
      revalidatePath("/my-content");
      return { processed: true, postId: candidate.id, result: "failed" };
    }
  }
  return { processed: false };
}
