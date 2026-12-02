CREATE TABLE "LeadBriefPhoto" (
    "id" TEXT NOT NULL,
    "briefId" TEXT NOT NULL,
    "productId" VARCHAR(80) NOT NULL,
    "objectKey" VARCHAR(500) NOT NULL,
    "fileName" VARCHAR(255) NOT NULL,
    "mime" VARCHAR(40) NOT NULL,
    "byteSize" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "LeadBriefPhoto_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "LeadBriefPhoto_objectKey_key" ON "LeadBriefPhoto"("objectKey");
CREATE UNIQUE INDEX "LeadBriefPhoto_briefId_productId_key" ON "LeadBriefPhoto"("briefId", "productId");
CREATE INDEX "LeadBriefPhoto_briefId_idx" ON "LeadBriefPhoto"("briefId");
ALTER TABLE "LeadBriefPhoto" ADD CONSTRAINT "LeadBriefPhoto_briefId_fkey"
  FOREIGN KEY ("briefId") REFERENCES "LeadBrief"("id") ON DELETE CASCADE ON UPDATE CASCADE;
