import { prisma } from "@/lib/db/client";
import { detectImageMime } from "@/lib/image-mime";
import { leadBriefPhotoKey, putObject } from "@/lib/storage";

export async function POST(request: Request, ctx: RouteContext<"/api/lead-briefs/[id]/photos">) {
  const { id } = await ctx.params;
  const form = await request.formData().catch(() => null);
  const file = form?.get("photo");
  const productId = form?.get("productId");
  if (!(file instanceof File) || typeof productId !== "string" || file.size < 12 || file.size > 10 * 1024 * 1024) return Response.json({ error: "photo_size_or_format" }, { status: 413 });
  const mime = await detectImageMime(file);
  if (!mime) return Response.json({ error: "photo_format" }, { status: 415 });
  const draft = await prisma.leadBrief.findUnique({ where: { id }, select: { status: true, wizardBrief: true } });
  if (!draft || draft.status !== "draft") return Response.json({ error: "draft_unavailable" }, { status: 404 });
  const value = draft.wizardBrief as { products?: Array<{ id?: string }> };
  if (!value.products?.some((product) => product.id === productId)) return Response.json({ error: "product_not_found" }, { status: 400 });
  const bytes = Buffer.from(await file.arrayBuffer());
  const objectKey = leadBriefPhotoKey(id, productId, mime);
  await putObject(objectKey, bytes);
  const prior = await prisma.leadBriefPhoto.findUnique({ where: { briefId_productId: { briefId: id, productId } } });
  await prisma.leadBriefPhoto.upsert({
    where: { briefId_productId: { briefId: id, productId } },
    create: { briefId: id, productId, objectKey, fileName: file.name.slice(0, 255), mime, byteSize: bytes.length },
    update: { objectKey, fileName: file.name.slice(0, 255), mime, byteSize: bytes.length },
  });
  if (prior) await (await import("@/lib/storage")).deleteObject(prior.objectKey);
  return Response.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
