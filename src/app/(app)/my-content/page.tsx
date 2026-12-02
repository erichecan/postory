import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { listConnectedPlatforms } from "@/lib/db/social";
import { approveLeadWorkspacePost, reopenLeadWorkspacePost, saveLeadWorkspacePost, uploadLeadWorkspacePhoto } from "@/lib/actions/lead-workspace";
import { getLeadPublishPlatform } from "@/lib/leads/publishing-policy";

export default async function MyContentPage() {
  const user = await requireUser();
  const [leads, connectedPlatforms] = await Promise.all([
    prisma.websiteLead.findMany({ where: { workspaceUserId: user.id }, orderBy: { workspaceProvisionedAt: "desc" }, include: { leadBrief: { include: { photos: true } }, workspacePosts: { orderBy: { date: "asc" } } } }),
    listConnectedPlatforms(user.id),
  ]);
  return <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
    <header><p className="text-xs font-semibold uppercase tracking-wider text-primary">PoStory · Client workspace</p><h1 className="mt-2 text-3xl font-semibold">{leads.length ? "My content calendars" : "My content"}</h1><p className="mt-2 text-muted-foreground">Edit each draft and date. Approved Instagram, Facebook, or TikTok posts publish on the scheduled date when that account is connected. Other posts stay in the download package for manual publishing. Your approval locks the exact image and caption.</p></header>
    {!leads.length ? <section className="rounded-xl border p-6">No PoStory experience is linked to this account yet. Contact Eric if you expected to see a plan.</section> : <>
      {leads.map((lead) => { const brief = lead.leadBrief?.wizardBrief as { products?: Array<{ id?: string; name?: string }> } | null; const products = brief?.products?.filter((product): product is { id: string; name: string } => typeof product.id === "string" && typeof product.name === "string") ?? []; return <section key={lead.id} className="space-y-4"><h2 className="text-xl font-semibold">{lead.businessName} content calendar</h2>
      {products.length > 0 && <form action={uploadLeadWorkspacePhoto} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-3"><input type="hidden" name="leadId" value={lead.id}/><label className="grid gap-1 text-sm">Product or service<select name="productId" required className="rounded-md border bg-background px-3 py-2">{products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label><label className="grid gap-1 text-sm">Reference photo (JPG, PNG or WebP, max 10 MB)<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required className="rounded-md border bg-background px-3 py-2"/></label><button className="self-end rounded-md border px-4 py-2 text-sm" type="submit">Upload approved photo</button></form>}
      {lead.workspacePosts.some((post) => !post.imageObjectKey) && <p className="rounded-lg bg-amber-500/10 p-3 text-sm">Some post images are not generated yet. These drafts include copy and schedule only; images will be added after production completes.</p>}
      <div className="space-y-4">{lead.workspacePosts.map((post) => { const publishPlatform = getLeadPublishPlatform(post.platform); const isConnected = Boolean(publishPlatform && connectedPlatforms.includes(publishPlatform)); return <article key={post.id} className="rounded-xl border p-4">
        <div className="mb-3 flex flex-wrap justify-between gap-2 text-sm"><span>{post.platform} · {post.date.toISOString().slice(0, 10)}</span><span className="font-medium">{post.status === "DRAFT" ? "Draft" : post.status === "APPROVED" ? "Approved · automatic publishing scheduled" : post.status === "APPROVED_MANUAL" ? "Approved · manual publishing" : post.status === "PUBLISHING" ? "Publishing" : post.status === "PUBLISHED" ? "Published" : post.status === "FAILED" ? "Publishing failed · manual review needed" : post.status}</span></div>
        {post.publishError === "choose_future_publish_date" && <p className="mb-3 rounded-lg bg-amber-500/10 p-3 text-sm">Choose a future date before approving this post.</p>}
        {post.status === "APPROVED_MANUAL" && <div className="mb-3 rounded-lg bg-amber-500/10 p-3 text-sm"><p>This post will not publish automatically. Download the content package to post it manually.{["connect_social_account_before_scheduled_date", "social_account_not_connected_at_schedule"].includes(post.publishError ?? "") && <> Connect an account in <a className="underline" href="/profile#connections">social settings</a>.</>}</p>{["connect_social_account_before_scheduled_date", "social_account_not_connected_at_schedule"].includes(post.publishError ?? "") && <form action={reopenLeadWorkspacePost} className="mt-2"><input type="hidden" name="postId" value={post.id}/><button className="underline" type="submit">Reopen to edit the date and approve again</button></form>}</div>}
        {post.status === "FAILED" && <p className="mb-3 rounded-lg bg-destructive/10 p-3 text-sm">The platform did not confirm publication. The post was not retried automatically to avoid duplicate posts. Download the package and contact PoStory for review.</p>}
        {post.imageObjectKey ? <img className="mb-3 max-h-72 rounded-lg object-cover" src={`/api/lead-production-media/${post.imageObjectKey}`} alt="Post preview"/> : <div className="mb-3 grid min-h-28 place-items-center rounded-lg bg-muted text-sm text-muted-foreground">Image pending</div>}
        <form action={saveLeadWorkspacePost} className="grid gap-3">
          <input type="hidden" name="postId" value={post.id}/>
          <label className="grid gap-1 text-sm">Publish date<input name="date" type="date" defaultValue={post.date.toISOString().slice(0, 10)} disabled={post.status === "APPROVED"} required className="rounded-md border bg-background px-3 py-2"/></label>
          <label className="grid gap-1 text-sm">Image headline<input name="headline" defaultValue={post.headline} disabled={post.status === "APPROVED"} required maxLength={240} className="rounded-md border bg-background px-3 py-2"/></label>
          <label className="grid gap-1 text-sm">Caption<textarea name="copy" defaultValue={post.copy} disabled={post.status === "APPROVED"} required maxLength={8000} rows={5} className="rounded-md border bg-background px-3 py-2"/></label>
          <label className="grid gap-1 text-sm">Call to action<input name="callToAction" defaultValue={post.callToAction} disabled={post.status === "APPROVED"} maxLength={300} className="rounded-md border bg-background px-3 py-2"/></label>
          <div className="flex gap-2"><button className="rounded-md border px-4 py-2 text-sm" type="submit" disabled={post.status === "APPROVED"}>Save changes</button></div>
        </form>
        {post.status === "DRAFT" && <form action={approveLeadWorkspacePost} className="mt-2"><input type="hidden" name="postId" value={post.id}/><button disabled={!post.imageObjectKey} className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50" type="submit">{!post.imageObjectKey ? "Approve after the image is ready" : publishPlatform && isConnected ? "Approve & schedule publishing" : "Approve for manual publishing"}</button></form>}
      </article>})}</div></section>})}
      <a className="inline-flex w-fit rounded-md border px-4 py-2 text-sm" href="/api/my-content/export">Download content package (images + schedule)</a>
    </>}
  </main>;
}
