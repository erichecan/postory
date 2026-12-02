ALTER TABLE "LeadWorkspacePost"
  ADD COLUMN "scheduledAt" TIMESTAMP(3),
  ADD COLUMN "publishStatus" "PublishStatus",
  ADD COLUMN "publishError" TEXT,
  ADD COLUMN "providerPostId" TEXT,
  ADD COLUMN "publishAttempts" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN "approvedImageSha256" VARCHAR(64),
  ADD COLUMN "approvedCaptionSha256" VARCHAR(64),
  ADD COLUMN "approvedAt" TIMESTAMP(3),
  ADD COLUMN "publishedAt" TIMESTAMP(3);

UPDATE "LeadWorkspacePost"
SET "scheduledAt" = ("date"::timestamp + INTERVAL '13 hours');

-- Earlier approvals were not tied to exact image/caption bytes. Require those
-- posts to be reviewed again before any scheduled publishing can occur.
UPDATE "LeadWorkspacePost"
SET "status" = 'DRAFT'
WHERE "status" = 'APPROVED';

CREATE INDEX "LeadWorkspacePost_status_scheduledAt_idx"
  ON "LeadWorkspacePost"("status", "scheduledAt");
