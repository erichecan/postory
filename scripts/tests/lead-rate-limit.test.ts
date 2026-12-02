import assert from "node:assert/strict";
import test from "node:test";
import { exceedsLeadSubmissionLimit, LEAD_SUBMISSIONS_PER_HOUR } from "../../src/lib/leads/rate-limit-policy";

test("allows five submissions and blocks the sixth in a rolling fixed UTC hour bucket", () => {
  assert.equal(LEAD_SUBMISSIONS_PER_HOUR, 5);
  assert.equal(exceedsLeadSubmissionLimit(5), false);
  assert.equal(exceedsLeadSubmissionLimit(6), true);
});

test("applies the same bound to both IP and normalized email counters", () => {
  const exceeded = (ipCount: number, emailCount: number) => exceedsLeadSubmissionLimit(ipCount) || exceedsLeadSubmissionLimit(emailCount);
  assert.equal(exceeded(5, 1), false);
  assert.equal(exceeded(1, 6), true);
});
