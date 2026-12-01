ALTER TABLE "WebsiteLead"
  ADD COLUMN "locale" VARCHAR(8) NOT NULL DEFAULT 'en',
  ADD COLUMN "submissionKey" VARCHAR(64),
  ADD COLUMN "leadSource" VARCHAR(128),
  ADD COLUMN "wizardBrief" JSONB,
  ADD COLUMN "operationsNotifiedAt" TIMESTAMP(3),
  ADD COLUMN "customerNotifiedAt" TIMESTAMP(3),
  ADD COLUMN "notificationError" TEXT;

CREATE UNIQUE INDEX "WebsiteLead_submissionKey_key" ON "WebsiteLead"("submissionKey");
