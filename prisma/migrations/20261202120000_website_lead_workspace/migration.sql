CREATE TABLE "LeadWorkspacePost" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "platform" VARCHAR(32) NOT NULL,
    "headline" VARCHAR(240) NOT NULL,
    "copy" TEXT NOT NULL,
    "callToAction" VARCHAR(300) NOT NULL,
    "visualDirection" VARCHAR(1000) NOT NULL,
    "imageObjectKey" TEXT,
    "status" VARCHAR(24) NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LeadWorkspacePost_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "LeadWorkspacePost_leadId_date_idx" ON "LeadWorkspacePost"("leadId", "date");
ALTER TABLE "WebsiteLead" ADD COLUMN "workspaceUserId" TEXT;
ALTER TABLE "WebsiteLead" ADD COLUMN "workspaceProvisionedAt" TIMESTAMP(3);
ALTER TABLE "WebsiteLead" ADD COLUMN "workspaceInviteError" TEXT;
CREATE INDEX "WebsiteLead_workspaceUserId_idx" ON "WebsiteLead"("workspaceUserId");
ALTER TABLE "WebsiteLead" ADD CONSTRAINT "WebsiteLead_workspaceUserId_fkey"
  FOREIGN KEY ("workspaceUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "LeadWorkspacePost" ADD CONSTRAINT "LeadWorkspacePost_leadId_fkey"
  FOREIGN KEY ("leadId") REFERENCES "WebsiteLead"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "LeadProductionImageJob" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "postIndex" INTEGER NOT NULL,
    "status" VARCHAR(24) NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "error" VARCHAR(500),
    "objectKey" VARCHAR(500),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LeadProductionImageJob_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "LeadProductionImageJob_objectKey_key" ON "LeadProductionImageJob"("objectKey");
CREATE UNIQUE INDEX "LeadProductionImageJob_leadId_postIndex_key" ON "LeadProductionImageJob"("leadId", "postIndex");
CREATE INDEX "LeadProductionImageJob_status_updatedAt_idx" ON "LeadProductionImageJob"("status", "updatedAt");
ALTER TABLE "LeadProductionImageJob" ADD CONSTRAINT "LeadProductionImageJob_leadId_fkey"
  FOREIGN KEY ("leadId") REFERENCES "WebsiteLead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
