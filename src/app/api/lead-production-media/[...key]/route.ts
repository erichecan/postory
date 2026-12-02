import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getObject, isLeadWorkspaceImageKey } from "@/lib/storage";

export async function GET(_request: Request, ctx: RouteContext<"/api/lead-production-media/[...key]">) {
  const key = (await ctx.params).key.join("/");
  if (!isLeadWorkspaceImageKey(key)) return new Response(null, { status: 404 });
  const job = await prisma.leadProductionImageJob.findUnique({ where: { objectKey: key }, select: { lead: { select: { workspaceUserId: true } } } });
  const user = await getCurrentUser();
  if (!job || !user || (user.role !== "ADMIN" && user.id !== job.lead.workspaceUserId)) return new Response(null, { status: 404 });
  const object = await getObject(key);
  if (!object) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(object.bytes), { headers: { "Content-Type": object.mime, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; sandbox" } });
}
