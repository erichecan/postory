import assert from "node:assert/strict";
import test from "node:test";
import { isAuthorizedQueueCall } from "../../src/lib/leads/queue-auth";

test("requires bearer token and configured audience and scheduler identity", async () => {
  const verify = async () => ({ email: "scheduler@project.iam.gserviceaccount.com", email_verified: true });
  assert.equal(await isAuthorizedQueueCall(null, "https://service.run.app", "scheduler@project.iam.gserviceaccount.com", verify), false);
  assert.equal(await isAuthorizedQueueCall("Bearer token", "", "scheduler@project.iam.gserviceaccount.com", verify), false);
  assert.equal(await isAuthorizedQueueCall("Bearer token", "https://service.run.app", "", verify), false);
});

test("accepts only a verified token belonging to the configured scheduler service account", async () => {
  const expected = "scheduler@project.iam.gserviceaccount.com";
  const verify = async (token: string, audience: string) => {
    assert.equal(audience, "https://service.run.app");
    if (token === "wrong-identity") return { email: "other@project.iam.gserviceaccount.com", email_verified: true };
    if (token === "unverified") return { email: expected, email_verified: false };
    if (token === "expired") throw new Error("invalid token");
    return { email: expected, email_verified: true };
  };
  assert.equal(await isAuthorizedQueueCall("Bearer valid", "https://service.run.app", expected, verify), true);
  assert.equal(await isAuthorizedQueueCall("Bearer wrong-identity", "https://service.run.app", expected, verify), false);
  assert.equal(await isAuthorizedQueueCall("Bearer unverified", "https://service.run.app", expected, verify), false);
  assert.equal(await isAuthorizedQueueCall("Bearer expired", "https://service.run.app", expected, verify), false);
});
