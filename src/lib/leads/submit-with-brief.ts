export type PersistedBrief<TJson> = { id: string; status: string; wizardBrief: TJson };

export async function submitLeadWithBrief<TData extends object, TJson, TLead>(
  data: TData,
  draftId: string,
  dependencies: {
    findDraft(id: string): Promise<PersistedBrief<TJson> | null>;
    createLead(data: TData & { wizardBrief?: TJson; leadBriefId?: string }): Promise<TLead>;
    markSubmitted(id: string): Promise<void>;
  },
) {
  if (!draftId) return dependencies.createLead(data);
  const draft = await dependencies.findDraft(draftId);
  if (!draft || draft.status !== "draft") throw new Error("Lead brief draft is unavailable");
  const lead = await dependencies.createLead({ ...data, wizardBrief: draft.wizardBrief, leadBriefId: draft.id });
  await dependencies.markSubmitted(draft.id);
  return lead;
}
