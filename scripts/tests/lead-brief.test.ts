import assert from "node:assert/strict";
import test from "node:test";
import { submitLeadWithBrief } from "../../src/lib/leads/submit-with-brief";

test("links the persisted server brief to one lead and marks the draft submitted", async () => {
  const calls: string[] = [];
  let created: Record<string, unknown> | undefined;
  const lead = await submitLeadWithBrief({ businessName: "Shop", wizardBrief: { forged: true } }, "brief-1", {
    findDraft: async (id) => { calls.push(`find:${id}`); return { id, status: "draft", wizardBrief: { goal: "awareness", products: [{ name: "Verified item" }] } }; },
    createLead: async (data) => { calls.push("create"); created = data; return { id: "lead-1" }; },
    markSubmitted: async (id) => { calls.push(`submitted:${id}`); },
  });
  assert.deepEqual(lead, { id: "lead-1" });
  assert.deepEqual(created?.wizardBrief, { goal: "awareness", products: [{ name: "Verified item" }] });
  assert.equal(created?.leadBriefId, "brief-1");
  assert.deepEqual(calls, ["find:brief-1", "create", "submitted:brief-1"]);
});

test("does not create a lead from missing or already submitted drafts", async () => {
  let creates = 0;
  const dependencies = {
    findDraft: async (id: string) => id === "missing" ? null : { id, status: "submitted", wizardBrief: {} },
    createLead: async () => { creates++; return { id: "unexpected" }; },
    markSubmitted: async () => undefined,
  };
  await assert.rejects(() => submitLeadWithBrief({}, "missing", dependencies), /unavailable/);
  await assert.rejects(() => submitLeadWithBrief({}, "already-used", dependencies), /unavailable/);
  assert.equal(creates, 0);
});

test("keeps application submissions without an industry draft working", async () => {
  const result = await submitLeadWithBrief({ businessName: "Shop" }, "", {
    findDraft: async () => null,
    createLead: async (data) => ({ id: "lead-1", ...data }),
    markSubmitted: async () => assert.fail("no draft should be updated"),
  });
  assert.deepEqual(result, { id: "lead-1", businessName: "Shop" });
});
