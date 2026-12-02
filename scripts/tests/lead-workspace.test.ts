import assert from "node:assert/strict";
import test from "node:test";
import { parseLeadPostSeeds } from "../../src/lib/leads/workspace-seed";
import { createTarGzip } from "../../src/lib/leads/export-package";
import { canClaimLeadImageJob } from "../../src/lib/leads/image-job-policy";
import { gunzipSync } from "node:zlib";

test("converts only valid, allowlisted reviewed plan entries into workspace posts", () => {
  const posts = parseLeadPostSeeds([
    { date: "2026-12-10", platform: "Instagram", headline: "A real dish", copy: "Ask us about the menu", callToAction: "Visit", visualDirection: "Use an approved photo" },
    { date: "2026-12-11", platform: "Unknown", headline: "Bad platform", copy: "No" },
    { date: "bad-date", platform: "Facebook", headline: "Bad date", copy: "No" },
    { date: "2026-12-12", platform: "Facebook", headline: "", copy: "Missing headline" },
  ]);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].date.toISOString().slice(0, 10), "2026-12-10");
  assert.equal(posts[0].imageObjectKey, null);
});

test("rejects unreviewed non-array plans", () => {
  assert.deepEqual(parseLeadPostSeeds({ posts: [] }), []);
});

test("builds an export archive containing schedule and image files", () => {
  const archive = createTarGzip([{ name: "content.csv", bytes: Buffer.from("Date,Platform\n") }, { name: "images/post-1.png", bytes: Buffer.from("image") }]);
  const tar = gunzipSync(archive);
  assert.match(tar.toString("utf8", 0, 100), /content.csv/);
  assert.match(tar.toString("utf8", 512, 612), /Date,Platform/);
  assert.match(tar.toString("utf8", 512, 612 + 512), /images\/post-1.png/);
});

test("image jobs can be retried after failure and reclaimed after a stale worker lease", () => {
  const now = Date.now();
  assert.equal(canClaimLeadImageJob("PENDING", new Date(now), now), true);
  assert.equal(canClaimLeadImageJob("FAILED", new Date(now), now), true);
  assert.equal(canClaimLeadImageJob("RUNNING", new Date(now - 60_000), now), false);
  assert.equal(canClaimLeadImageJob("RUNNING", new Date(now - 360_000), now), true);
  assert.equal(canClaimLeadImageJob("DONE", new Date(now - 360_000), now), false);
});
