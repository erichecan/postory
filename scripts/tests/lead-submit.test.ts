import assert from "node:assert/strict";
import test from "node:test";
import { persistLeadAndNotify, type LeadNotification, type LeadNotificationKind } from "../../src/lib/leads/persist-and-notify";

const notices: LeadNotification[] = [
  { kind: "operations", to: "ops@example.test", subject: "new lead", text: (id) => `lead=${id}` },
  { kind: "customer", to: "customer@example.test", subject: "received", text: "we received it" },
];

function harness(overrides: Partial<{
  createLead: () => Promise<{ id: string }>;
  sendMail: (mail: { to: string; subject: string; text: string }) => Promise<void>;
}> = {}) {
  const events: string[] = [];
  const mailCalls: Array<{ to: string; subject: string; text: string }> = [];
  const failuresSaved: string[][] = [];
  const logged: Array<[string, LeadNotificationKind, string]> = [];
  return {
    events, mailCalls, failuresSaved, logged,
    dependencies: {
      createLead: overrides.createLead ?? (async () => { events.push("create"); return { id: "lead-123" }; }),
      sendMail: overrides.sendMail ?? (async (mail) => { events.push(`mail:${mail.to}`); mailCalls.push(mail); }),
      markSent: async (id: string, kind: LeadNotificationKind) => { events.push(`sent:${id}:${kind}`); },
      recordFailures: async (_id: string, failures: string[]) => { failuresSaved.push(failures); },
      logFailure: (id: string, kind: LeadNotificationKind, reason: string) => { logged.push([id, kind, reason]); },
    },
  };
}

test("persists before sending and marks both confirmations", async () => {
  const h = harness();
  const result = await persistLeadAndNotify({ business: "Sushi" }, notices, h.dependencies);
  assert.deepEqual(h.events, ["create", "mail:ops@example.test", "sent:lead-123:operations", "mail:customer@example.test", "sent:lead-123:customer"]);
  assert.deepEqual(result.sent, ["operations", "customer"]);
  assert.deepEqual(result.failures, []);
  assert.equal(h.mailCalls[0].text, "lead=lead-123");
});

test("missing mail credentials do not discard the saved lead or skip the second notice", async () => {
  const h = harness({ sendMail: async () => { throw new Error("RESEND_API_KEY is not configured"); } });
  const result = await persistLeadAndNotify({ business: "Sushi" }, notices, h.dependencies);
  assert.equal(h.events[0], "create");
  assert.equal(result.lead.id, "lead-123");
  assert.deepEqual(result.failures, ["operations:resend_key_missing", "customer:resend_key_missing"]);
  assert.equal(h.failuresSaved.length, 1);
  assert.equal(h.events.filter((event) => event.startsWith("mail:")).length, 0);
  assert.deepEqual(h.logged.map((entry) => entry[0]), ["lead-123", "lead-123"]);
});

test("one failed notice does not block the other and stores a safe status", async () => {
  const h = harness({ sendMail: async (mail) => {
    if (mail.to === "ops@example.test") throw new Error("upstream returned 429 and personal details");
    h.mailCalls.push(mail);
  } });
  const result = await persistLeadAndNotify({ business: "Sushi" }, notices, h.dependencies);
  assert.deepEqual(result.sent, ["customer"]);
  assert.deepEqual(result.failures, ["operations:resend_http_429"]);
  assert.deepEqual(h.failuresSaved, [["operations:resend_http_429"]]);
  assert.equal(h.mailCalls.length, 1);
});

test("database failure propagates and sends no email", async () => {
  const h = harness({ createLead: async () => { throw new Error("db unavailable"); } });
  await assert.rejects(() => persistLeadAndNotify({}, notices, h.dependencies), /db unavailable/);
  assert.equal(h.mailCalls.length, 0);
  assert.equal(h.events.filter((event) => event.startsWith("mail:")).length, 0);
});
