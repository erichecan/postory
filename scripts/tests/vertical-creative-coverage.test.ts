import assert from "node:assert/strict";
import test from "node:test";
import { VERTICAL_SLUGS, getVerticalConfig } from "../../src/lib/verticals/config";
import { getMissingVerticalCreativeEntries } from "../../src/lib/verticals/creative-validation";

test("six industry pages each define six goals and complete A/B creative briefs", () => {
  assert.deepEqual(VERTICAL_SLUGS, ["sushi", "nails", "roofing", "accounting", "fitness", "retail"]);
  assert.deepEqual(getMissingVerticalCreativeEntries(), []);
  for (const slug of VERTICAL_SLUGS) assert.equal(getVerticalConfig(slug)?.goals.length, 6);
});

test("case dialog includes an illustrative disclaimer for all A/B branches", async () => {
  const { readFile } = await import("node:fs/promises");
  const picker = await readFile("src/components/visual/marketing-goal-picker.tsx", "utf8");
  assert.match(picker, /虚构品牌的行业营销方向示意/);
  assert.match(picker, /\["A","B"\]/);
  assert.match(picker, /打开完整案例/);
});
