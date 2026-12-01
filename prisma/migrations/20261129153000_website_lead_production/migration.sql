ALTER TABLE "WebsiteLead"
  ADD COLUMN "productionStatus" VARCHAR(32) NOT NULL DEFAULT 'NOT_STARTED',
  ADD COLUMN "productionPlan" JSONB,
  ADD COLUMN "productionError" TEXT,
  ADD COLUMN "productionGeneratedAt" TIMESTAMP(3),
  ADD COLUMN "copyReviewedAt" TIMESTAMP(3);
