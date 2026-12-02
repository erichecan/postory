import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { getObject } from "@/lib/storage";
import { createTarGzip, type PackageFile } from "@/lib/leads/export-package";

function csv(value: string) { return `"${value.replace(/"/g, '""')}"`; }

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return new Response(null, { status: 401 });
  const leads = await prisma.websiteLead.findMany({ where: { workspaceUserId: user.id }, orderBy: { workspaceProvisionedAt: "desc" }, select: { id: true, businessName: true, workspacePosts: { orderBy: { date: "asc" } } } });
  if (!leads.length) return new Response(null, { status: 404 });
  const files: PackageFile[] = [];
  const rows = [["Business", "Date", "Platform", "Headline", "Caption", "Call to action", "Status", "Image file"]];
  for (const lead of leads) for (const [index, post] of lead.workspacePosts.entries()) {
    const imageName = post.imageObjectKey ? `images/${lead.id}/post-${index + 1}.${post.imageObjectKey.split(".").pop()}` : "";
    rows.push([lead.businessName, post.date.toISOString().slice(0, 10), post.platform, post.headline, post.copy, post.callToAction, post.status, imageName]);
    if (post.imageObjectKey) {
      const image = await getObject(post.imageObjectKey);
      if (image) files.push({ name: imageName, bytes: image.bytes });
    }
  }
  files.unshift({ name: "content.csv", bytes: Buffer.from(rows.map((row) => row.map(csv).join(",")).join("\r\n"), "utf8") });
  files.push({ name: "README.txt", bytes: Buffer.from("PoStory client content package. Review approved content and dates before publishing. Approval in the workspace does not publish automatically.\n", "utf8") });
  const archive = createTarGzip(files);
  return new Response(new Uint8Array(archive), { headers: { "Content-Type": "application/gzip", "Content-Disposition": 'attachment; filename="postory-content-package.tar.gz"', "Cache-Control": "private, no-store" } });
}
