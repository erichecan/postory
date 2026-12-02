import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("cold-outreach code uses only the dedicated marketing transport", async () => {
  const outreach = await readFile("src/lib/db/outreach.ts", "utf8");
  assert.match(outreach, /from "@\/lib\/mail\/marketing"/);
  assert.doesNotMatch(outreach, /mail\/transactional|@\/lib\/mail"/);
  assert.match(outreach, /sendCampaignMail\(/);
});

test("transactional mail uses the postory.ca sender and independent Resend key", async () => {
  const mail = await readFile("src/lib/mail/transactional.ts", "utf8");
  assert.match(mail, /RESEND_API_KEY/);
  assert.match(mail, /no-reply@postory\.ca/);
  assert.doesNotMatch(mail, /MARKETING_MAIL/);
});

test("marketing transport requires a separate postorydaily.ca stack and cannot fall back to Resend", async () => {
  const mail = await readFile("src/lib/mail/marketing.ts", "utf8");
  assert.match(mail, /MARKETING_MAIL_API_URL/);
  assert.match(mail, /MARKETING_MAIL_API_KEY/);
  assert.match(mail, /@postorydaily\\\.ca/);
  assert.doesNotMatch(mail, /RESEND_API_KEY/);
});
