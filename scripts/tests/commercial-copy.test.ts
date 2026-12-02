import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const publicCopy = [
  "src/components/visual/official-pages.tsx",
  "src/components/visual/public-pages.tsx",
  "src/components/visual/audience-pages.tsx",
  "src/components/visual/audience-workspaces.tsx",
  "src/components/visual/store-marketing-experience.tsx",
  "src/components/restaurant/restaurant-brief-form.tsx",
  "src/components/visual/primitives.tsx",
  "src/components/demo/sushi/landing.tsx",
].join(" ").split(" ");

test("public offer copy has no service prices or stale monthly content counts", async () => {
  const sources = await Promise.all(publicCopy.map((path) => readFile(path, "utf8")));
  const source = sources.join("\n");
  for (const pattern of [/€\s*(?:99|149|249|299|499|599)\b/i, /\$\s*(?:99|149|249|299|499|599)\b/i, /(?:up to )?20 content pieces per month/i, /15 天及上[^\n]{0,30}20 条/]) {
    assert.doesNotMatch(source, pattern, `found forbidden or stale public copy: ${pattern}`);
  }
  assert.match(source, /30 posts this month|30 social posts|30 content pieces per month/i);
  assert.match(source, /example|示意/i);
});
