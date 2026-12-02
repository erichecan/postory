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
  assert.match(page, /NODE_ENV !== "production"\s*&&\s*<DemoLogin/);
  assert.match(action, /if \(process\.env\.NODE_ENV === "production"\) return/);
});
