import { createHash } from "node:crypto";
import { prisma } from "@/lib/db/client";
import { getObject } from "@/lib/storage";
import { verifyLeadPublishMediaToken } from "@/lib/leads/publish-media-token";

export async function GET(request: Request, ctx: RouteContext<"/api/lead-publication-media/[postId]">) {
  const { postId } = await ctx.params;
  const url = new URL(request.url);
  const expires = Number(url.searchParams.get("exp"));
  const sig = url.searchParams.get("sig") ?? "";
  const secret = process.env.AUTH_SECRET ?? "";
  if (!verifyLeadPublishMediaToken({ postId, expires, sig }, secret)) return new Response(null, { status: 404 });

  const post = await prisma.leadWorkspacePost.findUnique({ where: { id: postId }, select: { status: true, imageObjectKey: true, approvedImageSha256: true } });
  if (!post || !["PUBLISHING", "PUBLISHED"].includes(post.status) || !post.imageObjectKey || !post.approvedImageSha256) return new Response(null, { status: 404 });
  const image = await getObject(post.imageObjectKey);
  if (!image || createHash("sha256").update(image.bytes).digest("hex") !== post.approvedImageSha256) return new Response(null, { status: 404 });

  return new Response(new Uint8Array(image.bytes), { headers: {
    "Content-Type": image.mime,
    "Cache-Control": "private, no-store, max-age=0",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
  } });
}
