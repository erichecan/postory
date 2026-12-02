import assert from "node:assert/strict";
import test from "node:test";
import { VERTICAL_SLUGS, getVerticalConfig } from "../../src/lib/verticals/config";
import { getMissingVerticalCreativeEntries } from "../../src/lib/verticals/creative-validation";
import { getCalendarIndustry } from "../../src/lib/leads/industry-calendar";

test("six industry pages each define six goals and complete A/B creative briefs", () => {
  assert.deepEqual(VERTICAL_SLUGS, ["sushi", "nails", "roofing", "accounting", "fitness", "retail"]);
  assert.deepEqual(getMissingVerticalCreativeEntries(), []);
  for (const slug of VERTICAL_SLUGS) {
    const vertical = getVerticalConfig(slug)!;
    assert.equal(vertical.goals.length, 6);
    for (const goal of vertical.goals) {
      assert.match(goal.creative.copy, /【门店名称】/);
      assert.match(goal.creative.alternate.copy, /【门店名称】/);
      assert.notEqual(goal.creative.copy, goal.creative.alternate.copy);
    }
  }
});

test("case dialog includes an illustrative disclaimer for all A/B branches", async () => {
  const { readFile } = await import("node:fs/promises");
  const picker = await readFile("src/components/visual/marketing-goal-picker.tsx", "utf8");
  assert.match(picker, /虚构品牌的行业营销方向示意/);
  assert.match(picker, /\["A","B"\]/);
  assert.match(picker, /打开完整案例/);
  assert.match(picker, /示意文案/);
  assert.match(picker, /画面方案/);
});

test("all six industry guides map to a distinct production calendar category with matching event data", async () => {
  const { readFile } = await import("node:fs/promises");
  const events = JSON.parse(await readFile("src/data/marketing-events.json", "utf8")) as Array<{ industries: string[] }>;
  const mapping = Object.fromEntries(VERTICAL_SLUGS.map((slug) => [slug, getCalendarIndustry(slug)]));
  assert.deepEqual(Object.values(mapping).filter(Boolean).sort(), ["ACCOUNTING", "BEAUTY_HAIR", "FITNESS", "FOOD_TAKEAWAY", "RETAIL", "ROOFING"]);
  for (const [slug, category] of Object.entries(mapping)) {
    assert.ok(category, `${slug} has no calendar category`);
    assert.ok(events.some((event) => event.industries.includes(category)), `${slug} has no calendar events`);
  }
});
