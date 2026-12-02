import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("sitemap and robots metadata routes remain publicly reachable", async () => {
  const proxy = await readFile("src/proxy.ts", "utf8");
  const sitemap = await readFile("src/app/sitemap.ts", "utf8");
  const robots = await readFile("src/app/robots.ts", "utf8");

  assert.match(proxy, /"\/sitemap\.xml"/);
  assert.match(proxy, /"\/robots\.txt"/);
  assert.match(sitemap, /https:\/\/postory\.ca/);
  assert.match(sitemap, /VERTICAL_SLUGS\.map/);
  assert.match(sitemap, /"\/zh\/for-shops"/);
  assert.match(robots, /https:\/\/postory\.ca\/sitemap\.xml/);
  assert.match(robots, /disallow: \[/);
});
