CREATE TABLE "LeadSubmissionRateLimit" (
    "id" TEXT NOT NULL,
    "dimension" VARCHAR(16) NOT NULL,
    "keyHash" VARCHAR(64) NOT NULL,
    "windowStart" TIMESTAMP(3) NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LeadSubmissionRateLimit_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "LeadSubmissionRateLimit_dimension_keyHash_windowStart_key"
  ON "LeadSubmissionRateLimit"("dimension", "keyHash", "windowStart");
CREATE INDEX "LeadSubmissionRateLimit_windowStart_idx" ON "LeadSubmissionRateLimit"("windowStart");
