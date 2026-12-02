export const LEAD_IMAGE_JOB_STALE_MS = 5 * 60 * 1000;
export const LEAD_IMAGE_JOB_MAX_AUTOMATIC_RUNS = 4;
export const LEAD_IMAGE_JOB_RETRY_BASE_MS = 60 * 1000;
export function canClaimLeadImageJob(status: string, updatedAt: Date, now = Date.now()) {
  if (status === "PENDING" || status === "FAILED") return true;
  return status === "RUNNING" && now - updatedAt.getTime() > LEAD_IMAGE_JOB_STALE_MS;
}

export function leadImageJobRetryDelayMs(attempts: number) {
  return Math.min(LEAD_IMAGE_JOB_RETRY_BASE_MS * 2 ** Math.max(0, attempts - 1), 15 * 60 * 1000);
}

export function shouldAutomaticallyProcessLeadImageJob(status: string, attempts: number, error: string | null, updatedAt: Date, now = Date.now()) {
  if (status === "PENDING") return true;
  if (status === "RUNNING") return attempts < LEAD_IMAGE_JOB_MAX_AUTOMATIC_RUNS;
  return status === "FAILED"
    && attempts < LEAD_IMAGE_JOB_MAX_AUTOMATIC_RUNS
    && error !== "approved_product_photo_required"
    && error !== "image_provider_rejected"
    && now - updatedAt.getTime() >= leadImageJobRetryDelayMs(attempts);
}
