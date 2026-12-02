import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { estimateCostMicros, getImageProvider } from "../../src/lib/ai/provider";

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
  assert.doesNotMatch(workflow, /AI_PROVIDER=fake/);
});

test("daily cost reservations match the provider's recorded image cost", () => {
  assert.equal(estimateCostMicros("standard"), 120_000);
  assert.equal(estimateCostMicros("hd"), 250_000);
});
