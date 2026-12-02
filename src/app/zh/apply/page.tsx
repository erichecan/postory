import { ApplyPage } from "@/components/visual/official-pages";
import { prisma } from "@/lib/db/client";
export default async function Page({ searchParams }: PageProps<"/zh/apply">) {
  const { type, submitted, delivery, leadSource, brief } = await searchParams;
  const draft = typeof brief === "string" && brief.length <= 40 ? await prisma.leadBrief.findUnique({ where: { id: brief }, select: { wizardBrief: true, status: true } }) : null;
  const wizardBrief = draft?.status === "draft" ? JSON.stringify(draft.wizardBrief) : "";
  return <ApplyPage type={typeof type === "string" ? type : ""} submitted={submitted === "1"} deliveryFailed={delivery === "failed"} leadSource={typeof leadSource === "string" ? leadSource : "website"} briefId={typeof brief === "string" && wizardBrief ? brief : ""} wizardBrief={wizardBrief} chinese />;
}
