import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("internal demos require administrator authorization", async () => {
  for (const path of ["src/app/demo/review/page.tsx", "src/app/demo/design-system/page.tsx"]) {
    const page = await readFile(path, "utf8");
    assert.match(page, /await requireAdmin\(\)/, `${path} must gate the route`);
  }
});

test("shared demo login is not rendered or accepted in production", async () => {
  const page = await readFile("src/app/(auth)/login/page.tsx", "utf8");
  const action = await readFile("src/lib/actions/auth.ts", "utf8");
  const zh = await readFile("src/i18n/messages/zh/auth.json", "utf8");
  const en = await readFile("src/i18n/messages/en/auth.json", "utf8");
  const zhProfile = await readFile("src/i18n/messages/zh/profile.json", "utf8");
  const enProfile = await readFile("src/i18n/messages/en/profile.json", "utf8");
  assert.match(page, /NODE_ENV !== "production"\s*&&\s*<DemoLogin/);
  assert.match(action, /if \(process\.env\.NODE_ENV === "production"\) return/);
  assert.doesNotMatch(zh, /小满咖啡|所有人共用这个账号|"demo"\s*:/);
  assert.doesNotMatch(en, /Xiaoman Coffee|shared by everyone|"demo"\s*:/i);
  assert.doesNotMatch(zhProfile, /小满咖啡/);
  assert.doesNotMatch(enProfile, /Xiaoman Coffee/i);
});
