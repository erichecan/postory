import assert from "node:assert/strict";
import test from "node:test";
import { ProviderError } from "../../src/lib/ai/types";
import { generateWithRetry } from "../../src/lib/ai/retry-generation";

test("retries transient image errors twice with exponential delays", async () => {
  let attempts = 0;
  const delays: number[] = [];
  const result = await generateWithRetry(async () => {
    attempts++;
    if (attempts < 3) throw new ProviderError("failed", "temporary provider error");
    return "image";
  }, async (ms) => { delays.push(ms); });
  assert.equal(result, "image");
  assert.equal(attempts, 3);
  assert.deepEqual(delays, [250, 500]);
});

test("does not retry rejected requests and stops after three transient failures", async () => {
  let attempts = 0;
  await assert.rejects(() => generateWithRetry(async () => { attempts++; throw new ProviderError("rejected", "bad input"); }, async () => undefined), /bad input/);
  assert.equal(attempts, 1);
  attempts = 0;
  await assert.rejects(() => generateWithRetry(async () => { attempts++; throw new Error("temporary"); }, async () => undefined), /temporary/);
  assert.equal(attempts, 3);
});
