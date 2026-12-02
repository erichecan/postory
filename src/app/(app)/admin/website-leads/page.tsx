import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/lib/db/client";
import { AdminSubnav } from "@/components/admin/admin-subnav";
import { generateLeadExperience, markLeadCopyReviewed, retryLeadNotifications } from "@/lib/actions/website-lead-production";

export default async function WebsiteLeadsPage() {
  await requireAdmin();
  const leads = await prisma.websiteLead.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { leadBrief: { include: { photos: true } } } });
  return <main className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-10">
    <header className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-2xl font-semibold">Website applications</h1><p className="mt-1 text-sm text-muted-foreground">Latest {leads.length} requests, wizard briefs and notification status.</p></div><AdminSubnav active="websiteLeads" /></header>
    {!leads.length ? <p className="text-sm text-muted-foreground">No applications yet.</p> : <div className="space-y-3">{leads.map((lead) => <article key={lead.id} className="rounded-xl border p-4">
      <div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-semibold">{lead.businessName} · {lead.type.toLowerCase()}</h2><p className="text-sm">{lead.contactName} · <a className="underline" href={`mailto:${lead.email}`}>{lead.email}</a> · {lead.phone} · {lead.location}</p></div><time className="text-sm text-muted-foreground">{lead.createdAt.toISOString()}</time></div>
      <p className="mt-2 text-sm">Industry: {lead.industry ?? "—"} · Platforms: {lead.platforms ?? "—"} · Source: {lead.leadSource ?? "—"}</p>
      <p className="mt-1 text-sm">Operator email: {lead.operationsNotifiedAt ? "sent" : "pending"} · Customer email: {lead.customerNotifiedAt ? "sent" : "pending"}</p>
      {lead.notificationError && <p className="mt-2 rounded bg-destructive/10 p-2 text-sm text-destructive">Notification error: {lead.notificationError}</p>}
      {(!lead.operationsNotifiedAt || !lead.customerNotifiedAt) && <form action={retryLeadNotifications} className="mt-2"><input type="hidden" name="leadId" value={lead.id}/><button className="rounded-md border px-3 py-2 text-sm hover:bg-muted" type="submit">Retry pending emails</button></form>}
      {lead.notes && <p className="mt-2 whitespace-pre-wrap text-sm">{lead.notes}</p>}
      {lead.wizardBrief && <details className="mt-3"><summary className="cursor-pointer text-sm font-medium">Industry wizard brief</summary><pre className="mt-2 overflow-x-auto rounded bg-muted p-3 text-xs">{JSON.stringify(lead.wizardBrief, null, 2)}</pre></details>}
      {!!lead.leadBrief?.photos.length && <section className="mt-3"><h3 className="text-sm font-medium">Private customer photos</h3><div className="mt-2 flex flex-wrap gap-3">{lead.leadBrief.photos.map((photo) => <figure key={photo.id}><img className="h-28 w-36 rounded border object-cover" src={`/api/private-lead-media/${photo.objectKey}`} alt={photo.fileName}/><figcaption className="max-w-36 truncate text-xs">{photo.fileName}</figcaption></figure>)}</div></section>}
      {lead.type === "SHOP" && lead.wizardBrief && <section className="mt-4 border-t pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-semibold">7 day experience production</h3><p className="text-sm text-muted-foreground">Status: {lead.productionStatus}. Text drafts only; image creation, client confirmation and publishing remain separate manual steps.</p></div><form action={generateLeadExperience}><input type="hidden" name="leadId" value={lead.id}/><button className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted" type="submit">{lead.productionPlan ? "Regenerate 7 drafts" : "Generate 7 drafts"}</button></form></div>
        {lead.productionError && <p className="mt-3 rounded bg-destructive/10 p-2 text-sm text-destructive">Generation error: {lead.productionError}</p>}
        {Array.isArray(lead.productionPlan) && <div className="mt-4 space-y-3">{lead.productionPlan.map((post, index) => {
          const item = post && typeof post === "object" && !Array.isArray(post) ? post as Record<string, unknown> : {};
          return <article key={`${lead.id}-${index}`} className="rounded-lg bg-muted/40 p-3"><div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground"><span>{String(item.date ?? "")} · {String(item.platform ?? "")}</span><span>{String(item.contentFormat ?? "")}</span></div><h4 className="mt-1 font-medium">{String(item.headline ?? "")}</h4><p className="mt-1 whitespace-pre-wrap text-sm">{String(item.copy ?? "")}</p><p className="mt-2 text-sm"><b>CTA:</b> {String(item.callToAction ?? "")}</p><p className="mt-2 text-xs text-muted-foreground"><b>Visual brief:</b> {String(item.visualDirection ?? "")}</p>{typeof item.promotionTerms === "string" && item.promotionTerms && <p className="mt-2 rounded bg-amber-500/10 p-2 text-sm"><b>Promotion terms for verification:</b> {item.promotionTerms}</p>}</article>;
        })}</div>}
        {lead.productionStatus === "DRAFT_READY" && <form action={markLeadCopyReviewed} className="mt-4 space-y-2 rounded-lg border p-3"><input type="hidden" name="leadId" value={lead.id}/><label className="flex gap-2 text-sm"><input type="checkbox" name="confirmedFacts" value="yes" required/>I checked each post against the application and wizard facts.</label><label className="flex gap-2 text-sm"><input type="checkbox" name="checkedClaims" value="yes" required/>I checked prices, promotion terms and claims; unconfirmed claims are removed.</label><button className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground" type="submit">Mark copy as human reviewed</button></form>}
        {lead.copyReviewedAt && <p className="mt-3 text-sm text-emerald-700">Copy reviewed by an administrator on {lead.copyReviewedAt.toISOString()}. Client approval is still required before publishing.</p>}
      </section>}
    </article>)}</div>}
  </main>;
}
