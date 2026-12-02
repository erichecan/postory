import "server-only";
import { createHmac } from "node:crypto";
import { prisma } from "@/lib/db/client";
import { exceedsLeadSubmissionLimit } from "@/lib/leads/rate-limit-policy";

function rateKey(value: string, dimension: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is required for lead rate limiting");
  return createHmac("sha256", secret).update(`${dimension}:${value}`).digest("hex");
}

/** Database-backed atomic counters are shared by every Cloud Run instance. */
export async function leadSubmissionRateLimited(ip: string, email: string, now = new Date()) {
  const windowStart = new Date(now);
  windowStart.setUTCMinutes(0, 0, 0);
  const buckets = [
    { dimension: "ip", keyHash: rateKey(ip || "unknown", "ip") },
    { dimension: "email", keyHash: rateKey(email.trim().toLowerCase(), "email") },
  ];
  return prisma.$transaction(async (tx) => {
    const results = await Promise.all(buckets.map(({ dimension, keyHash }) => tx.leadSubmissionRateLimit.upsert({
      where: { dimension_keyHash_windowStart: { dimension, keyHash, windowStart } },
      create: { dimension, keyHash, windowStart, count: 1 },
      update: { count: { increment: 1 } },
      select: { count: true },
    })));
    await tx.leadSubmissionRateLimit.deleteMany({ where: { windowStart: { lt: new Date(now.getTime() - 48 * 60 * 60 * 1000) } } });
    return results.some(({ count }) => exceedsLeadSubmissionLimit(count));
  });
}
