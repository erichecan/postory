CREATE TABLE "LeadBrief" (
    "id" TEXT NOT NULL,
    "wizardBrief" JSONB NOT NULL,
    "status" VARCHAR(24) NOT NULL DEFAULT 'draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LeadBrief_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "LeadBrief_status_updatedAt_idx" ON "LeadBrief"("status", "updatedAt");
ALTER TABLE "WebsiteLead" ADD COLUMN "leadBriefId" TEXT;
CREATE UNIQUE INDEX "WebsiteLead_leadBriefId_key" ON "WebsiteLead"("leadBriefId");
ALTER TABLE "WebsiteLead" ADD CONSTRAINT "WebsiteLead_leadBriefId_fkey"
  FOREIGN KEY ("leadBriefId") REFERENCES "LeadBrief"("id") ON DELETE SET NULL ON UPDATE CASCADE;
