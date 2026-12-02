import "server-only";
import { prisma } from "@/lib/db/client";
import { openAiImageProvider } from "@/lib/ai/openai-image-provider";
import { ProviderError } from "@/lib/ai/types";
import { getObject, leadWorkspaceImageKey, putObject } from "@/lib/storage";
import { canClaimLeadImageJob, LEAD_IMAGE_JOB_MAX_AUTOMATIC_RUNS, shouldAutomaticallyProcessLeadImageJob } from "@/lib/leads/image-job-policy";

const STALE_MS = 5 * 60 * 1000;

function getString(value: unknown) { return typeof value === "string" ? value : ""; }

async function runJob(jobId: string, automatic: boolean) {
  const job = await prisma.leadProductionImageJob.findUnique({ where: { id: jobId }, include: { lead: { include: { leadBrief: { include: { photos: true } } } } } });
  if (!job || job.lead.productionStatus !== "DRAFT_READY" || job.status === "DONE" || (automatic && !shouldAutomaticallyProcessLeadImageJob(job.status, job.attempts, job.error, job.updatedAt))) return false;
  if (!canClaimLeadImageJob(job.status, job.updatedAt)) return false;
  const claimable = job.status === "RUNNING"
    ? { id: job.id, status: "RUNNING", updatedAt: { lt: new Date(Date.now() - STALE_MS) } }
    : { id: job.id, status: { in: ["PENDING", "FAILED"] } };
  const claim = await prisma.leadProductionImageJob.updateMany({ where: claimable, data: { status: "RUNNING", attempts: { increment: 1 }, error: null } });
  if (claim.count !== 1) return false;
  try {
    const plan = Array.isArray(job.lead.productionPlan) ? job.lead.productionPlan : [];
    const post = plan[job.postIndex] && typeof plan[job.postIndex] === "object" && !Array.isArray(plan[job.postIndex]) ? plan[job.postIndex] as Record<string, unknown> : null;
    const brief = job.lead.leadBrief?.wizardBrief as { products?: Array<{ id?: string; name?: string }> } | undefined;
    const products = brief?.products ?? [];
    const expectedProduct = products.length ? products[job.postIndex % products.length] : undefined;
    const photos = job.lead.leadBrief?.photos ?? [];
    const photo = expectedProduct?.id
      ? photos.find((candidate) => candidate.productId === expectedProduct.id)
      : photos.length === 1 ? photos[0] : undefined;
    const reference = photo ? await getObject(photo.objectKey) : null;
    if (!post || !reference) throw new Error("approved_product_photo_required");
    const formats = { Instagram: "square", Facebook: "portrait", TikTok: "story", "小红书": "portrait" } as const;
    const platform = getString(post.platform);
    const ratio = platform in formats ? formats[platform as keyof typeof formats] : "square";
    const prompt = [
      "Edit the supplied customer's exact approved product or service photo into a polished social campaign visual.",
      `Business category: ${job.lead.industry ?? "local business"}. Approved headline: ${getString(post.headline)}. Visual direction: ${getString(post.visualDirection)}.`,
      "Keep the actual product, visible ingredients, color, shape, count and package faithful to the reference. Do not invent extra items, prices, discounts, ratings, awards, logos, text, letters, numbers or claims. Do not add typography. Create only a clean, professional image composition with useful negative space.",
    ].join(" ");
    const generated = await openAiImageProvider.generate({ prompt, ratio, quality: "standard", input: reference, timeoutMs: 70_000 });
    const objectKey = leadWorkspaceImageKey(job.leadId, job.id, generated.mime);
    await putObject(objectKey, generated.bytes);
    await prisma.leadProductionImageJob.update({ where: { id: job.id }, data: { status: "DONE", objectKey, error: null } });
    if (typeof post.date === "string" && typeof post.headline === "string") {
      await prisma.leadWorkspacePost.updateMany({ where: { leadId: job.leadId, date: new Date(`${post.date}T00:00:00Z`), headline: post.headline, imageObjectKey: null }, data: { imageObjectKey: objectKey } });
    }
    return true;
  } catch (error) {
    const reason = error instanceof Error && error.message === "approved_product_photo_required"
      ? error.message
      : error instanceof ProviderError && error.code === "rejected"
        ? "image_provider_rejected"
        : "image_generation_failed_after_retries";
    await prisma.leadProductionImageJob.update({ where: { id: job.id }, data: { status: "FAILED", error: reason } });
    return true;
  }
}

export async function processLeadImageJob(jobId: string, options: { manual?: boolean } = {}) {
  return runJob(jobId, !options.manual);
}

export async function processNextLeadImageJob() {
  const now = Date.now();
  const candidates = await prisma.leadProductionImageJob.findMany({
    where: {
      lead: { productionStatus: "DRAFT_READY" },
      OR: [
        { status: "PENDING" },
        { status: "FAILED", attempts: { lt: LEAD_IMAGE_JOB_MAX_AUTOMATIC_RUNS }, error: { notIn: ["approved_product_photo_required", "image_provider_rejected"] } },
        { status: "RUNNING", updatedAt: { lt: new Date(now - STALE_MS) }, attempts: { lt: LEAD_IMAGE_JOB_MAX_AUTOMATIC_RUNS } },
      ],
    },
    orderBy: [{ createdAt: "asc" }, { postIndex: "asc" }],
    take: 10,
      select: { id: true, status: true, updatedAt: true, attempts: true, error: true },
  });
  for (const candidate of candidates) {
    if (!canClaimLeadImageJob(candidate.status, candidate.updatedAt, now) || !shouldAutomaticallyProcessLeadImageJob(candidate.status, candidate.attempts, candidate.error, candidate.updatedAt, now)) continue;
    if (await runJob(candidate.id, true)) return { processed: true, jobId: candidate.id };
  }
  return { processed: false };
}
