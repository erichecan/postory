import assert from "node:assert/strict";
import test from "node:test";
import { getLeadPublishPlatform, getLeadScheduledAt, leadWorkspaceCaption } from "../../src/lib/leads/publishing-policy";
import { createLeadPublishMediaToken, verifyLeadPublishMediaToken } from "../../src/lib/leads/publish-media-token";

test("only connected-platform destinations are automatically publishable", () => {
  assert.equal(getLeadPublishPlatform("Instagram"), "instagram");
  assert.equal(getLeadPublishPlatform("Facebook"), "facebook");
  assert.equal(getLeadPublishPlatform("TikTok"), "tiktok");
  assert.equal(getLeadPublishPlatform("小红书"), null);
  assert.equal(getLeadPublishPlatform("unknown"), null);
});

test("calendar dates map to morning delivery and keep the day stable", () => {
  const at = getLeadScheduledAt(new Date("2027-02-03T00:00:00Z"));
  assert.equal(at.toISOString(), "2027-02-03T13:00:00.000Z");
});

test("the exact approved caption includes headline, body, and call to action", () => {
  assert.equal(leadWorkspaceCaption({ headline: " Title ", copy: "Body", callToAction: "Ask us" }), "Title\n\nBody\n\nAsk us");
});

test("publication media URLs are time-limited and bound to one post id", () => {
  const token = createLeadPublishMediaToken("post_abc123", "test-secret", 1_000);
  assert.equal(verifyLeadPublishMediaToken({ postId: "post_abc123", ...token }, "test-secret", 1_001), true);
  assert.equal(verifyLeadPublishMediaToken({ postId: "another_post", ...token }, "test-secret", 1_001), false);
  assert.equal(verifyLeadPublishMediaToken({ postId: "post_abc123", ...token, expires: 1_001 }, "test-secret", 1_001), false);
  assert.equal(verifyLeadPublishMediaToken({ postId: "post_abc123", ...token, expires: 1_000 + 3_600 }, "test-secret", 1_001), false);
});

test("approval, scheduled queue, private media route, and manual fallback are wired together", async () => {
  const { readFile } = await import("node:fs/promises");
  const [actions, runner, queue, mediaRoute, workspace, schema, migration] = await Promise.all([
    readFile("src/lib/actions/lead-workspace.ts", "utf8"),
    readFile("src/lib/leads/publish-runner.ts", "utf8"),
    readFile("src/app/api/lead-production/queue/route.ts", "utf8"),
    readFile("src/app/api/lead-publication-media/[postId]/route.ts", "utf8"),
    readFile("src/app/(app)/my-content/page.tsx", "utf8"),
    readFile("prisma/schema.prisma", "utf8"),
    readFile("prisma/migrations/20261202183000_lead_workspace_publishing/migration.sql", "utf8"),
  ]);
  assert.match(actions, /approvedImageSha256: checked\.sha256/);
  assert.match(actions, /approvedCaptionSha256: captionSha256\(caption\)/);
  assert.match(actions, /owned\.status !== "DRAFT"/);
  assert.match(runner, /publication_worker_stalled_manual_review/);
  assert.match(queue, /processNextLeadWorkspacePublication/);
  assert.match(mediaRoute, /verifyLeadPublishMediaToken/);
  assert.match(mediaRoute, /\["PUBLISHING", "PUBLISHED"\]/);
  assert.match(workspace, /manual publishing/);
  assert.match(schema, /approvedImageSha256 String\?/);
  assert.match(schema, /scheduledAt DateTime\?/);
  assert.match(migration, /WHERE "status" = 'APPROVED'/);
});
