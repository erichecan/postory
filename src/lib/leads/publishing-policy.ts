import { requiresConnection, type PublishPlatformId } from "@/lib/platforms";

const PLATFORM_BY_WORKSPACE_LABEL: Record<string, PublishPlatformId> = {
  Instagram: "instagram",
  Facebook: "facebook",
  TikTok: "tiktok",
  "小红书": "xiaohongshu",
};

export function getLeadPublishPlatform(label: string): PublishPlatformId | null {
  const platform = PLATFORM_BY_WORKSPACE_LABEL[label];
  return platform && requiresConnection(platform) ? platform : null;
}

export function getLeadScheduledAt(date: Date) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const day = date.getUTCDate();
  // 13:00 UTC is 08:00 or 09:00 in Toronto through the year.
  return new Date(Date.UTC(year, month, day, 13, 0, 0));
}

export function leadWorkspaceCaption(post: { headline: string; copy: string; callToAction: string }) {
  return [post.headline.trim(), post.copy.trim(), post.callToAction.trim()].filter(Boolean).join("\n\n");
}

