import { getLeadScheduledAt } from "@/lib/leads/publishing-policy";

export type LeadPostSeed = {
  date: Date; scheduledAt: Date; platform: string; headline: string; copy: string; callToAction: string; visualDirection: string; imageObjectKey: null;
};

export function parseLeadPostSeeds(value: unknown): LeadPostSeed[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
    const post = entry as Record<string, unknown>;
    if (typeof post.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(post.date) || !Number.isFinite(Date.parse(`${post.date}T00:00:00Z`))) return [];
    if (typeof post.platform !== "string" || !["Instagram", "Facebook", "TikTok", "小红书"].includes(post.platform)) return [];
    const headline = typeof post.headline === "string" ? post.headline.trim().slice(0, 240) : "";
    const copy = typeof post.copy === "string" ? post.copy.trim().slice(0, 8000) : "";
    if (!headline || !copy) return [];
    return [{
      date: new Date(`${post.date}T00:00:00Z`), scheduledAt: getLeadScheduledAt(new Date(`${post.date}T00:00:00Z`)), platform: post.platform, headline, copy,
      callToAction: typeof post.callToAction === "string" ? post.callToAction.trim().slice(0, 300) : "",
      visualDirection: typeof post.visualDirection === "string" ? post.visualDirection.trim().slice(0, 1000) : "",
      imageObjectKey: null,
    }];
  });
}
