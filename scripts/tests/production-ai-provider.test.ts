import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { estimateCostMicros, getImageProvider } from "../../src/lib/ai/provider";
import { providerError } from "../../src/lib/ai/openai-image-provider";

test("production cannot serve placeholder images and deploys the OpenAI provider", () => {
  const env = process.env as Record<string, string | undefined>;
  const previousNodeEnv = env["NODE_ENV"];
  const previousProvider = env["AI_PROVIDER"];
  try {
    env["NODE_ENV"] = "production";
    env["AI_PROVIDER"] = "fake";
    assert.throws(() => getImageProvider(), /not allowed in production/);

    env["AI_PROVIDER"] = "openai";
    assert.equal(getImageProvider().name, "openai");
  } finally {
    if (previousNodeEnv === undefined) delete env["NODE_ENV"];
    else env["NODE_ENV"] = previousNodeEnv;
    if (previousProvider === undefined) delete env["AI_PROVIDER"];
    else env["AI_PROVIDER"] = previousProvider;
  }
});

test("Cloud Run deploy selects OpenAI and injects its server-side key", async () => {
  const workflow = await readFile(".github/workflows/deploy-web.yml", "utf8");
  assert.match(workflow, /AI_PROVIDER=openai/);
  assert.match(workflow, /OPENAI_API_KEY=postory-openai-api-key:latest/);
  assert.match(workflow, /Validate OpenAI API credential before deployment/);
  assert.match(workflow, /api\.openai\.com\/v1\/models/);
  assert.doesNotMatch(workflow, /AI_PROVIDER=fake/);
});

test("daily cost reservations match the provider's recorded image cost", () => {
  assert.equal(estimateCostMicros("standard"), 120_000);
  assert.equal(estimateCostMicros("hd"), 250_000);
});

test("authentication and invalid request errors are permanent and not retried", () => {
  for (const status of [400, 401, 403, 422]) assert.equal(providerError(status, "rejected").code, "rejected");
  assert.equal(providerError(500, "temporary").code, "failed");
});
