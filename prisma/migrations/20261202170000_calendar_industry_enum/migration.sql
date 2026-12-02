CREATE TYPE "CalendarIndustry" AS ENUM (
  'FOOD_TAKEAWAY',
  'BEAUTY_HAIR',
  'FITNESS',
  'PHONE_REPAIR',
  'ROOFING',
  'ACCOUNTING',
  'RETAIL',
  'OTHER'
);

ALTER TABLE "MarketingEvent"
  ALTER COLUMN "industries" TYPE "CalendarIndustry"[]
  USING "industries"::text[]::"CalendarIndustry"[];
