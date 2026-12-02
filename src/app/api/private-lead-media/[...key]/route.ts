import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getObject, isLeadBriefPhotoKey } from "@/lib/storage";

export async function GET(_request: Request, ctx: RouteContext<"/api/private-lead-media/[...key]">) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") return new Response(null, { status: 404 });
  const key = (await ctx.params).key.join("/");
  if (!isLeadBriefPhotoKey(key) || !(await prisma.leadBriefPhoto.findUnique({ where: { objectKey: key }, select: { id: true } }))) return new Response(null, { status: 404 });
  const object = await getObject(key);
  if (!object) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(object.bytes), { headers: { "Content-Type": object.mime, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; sandbox" } });
}
