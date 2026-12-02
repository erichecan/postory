import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getObject, isLeadBriefPhotoKey } from "@/lib/storage";

export async function GET(_request: Request, ctx: RouteContext<"/api/private-lead-media/[...key]">) {
  const user = await getCurrentUser();
  const key = (await ctx.params).key.join("/");
  if (!user || !isLeadBriefPhotoKey(key)) return new Response(null, { status: 404 });
  const photo = await prisma.leadBriefPhoto.findUnique({ where: { objectKey: key }, select: { id: true, brief: { select: { lead: { select: { workspaceUserId: true } } } } } });
  if (!photo || !photo.brief.lead || (user.role !== "ADMIN" && photo.brief.lead.workspaceUserId !== user.id)) return new Response(null, { status: 404 });
  const object = await getObject(key);
  if (!object) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(object.bytes), { headers: { "Content-Type": object.mime, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; sandbox" } });
}
