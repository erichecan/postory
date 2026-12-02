export const LEAD_IMAGE_JOB_STALE_MS = 5 * 60 * 1000;
export function canClaimLeadImageJob(status: string, updatedAt: Date, now = Date.now()) {
  if (status === "PENDING" || status === "FAILED") return true;
  return status === "RUNNING" && now - updatedAt.getTime() > LEAD_IMAGE_JOB_STALE_MS;
}
