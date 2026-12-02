UPDATE "MarketingEvent"
SET "industries" = array_append("industries", 'RETAIL'::"CalendarIndustry")
WHERE "id" IN ('ca-thanksgiving-2026', 'black-friday-2026', 'christmas-season-2026', 'boxing-day-2026', 'valentines-day-2027', 'ca-mothers-day-2027', 'back-to-school-2027')
  AND NOT ('RETAIL'::"CalendarIndustry" = ANY("industries"));

INSERT INTO "MarketingEvent" ("id", "startDate", "endDate", "nameZh", "nameEn", "region", "industries", "prepWeeks", "source") VALUES
('accounting-tax-document-season-2027', DATE '2027-02-01', DATE '2027-04-30', '报税资料准备季', 'Tax document preparation season', 'CA', ARRAY['ACCOUNTING'::"CalendarIndustry"], 4, 'PoStory editorial planning window. No filing deadline or tax advice is stated; verify applicable dates with the relevant authority before publication.'),
('accounting-year-end-records-2026', DATE '2026-11-01', DATE '2026-12-31', '年末账务整理季', 'Year-end bookkeeping preparation', 'CA', ARRAY['ACCOUNTING'::"CalendarIndustry"], 4, 'PoStory editorial planning window; service scope and client deadlines must be confirmed by the accounting firm.'),
('roofing-spring-maintenance-2027', DATE '2027-03-01', DATE '2027-05-31', '春季屋顶维护规划季', 'Spring roof maintenance planning', 'CA', ARRAY['ROOFING'::"CalendarIndustry"], 6, 'PoStory editorial planning window, not a weather or damage claim; service capacity and scope must be confirmed by the contractor.'),
('roofing-fall-maintenance-2027', DATE '2027-09-01', DATE '2027-11-30', '秋季屋顶维护规划季', 'Fall roof maintenance planning', 'CA', ARRAY['ROOFING'::"CalendarIndustry"], 6, 'PoStory editorial planning window, not a weather or damage claim; service capacity and scope must be confirmed by the contractor.')
ON CONFLICT ("id") DO UPDATE SET
  "startDate" = EXCLUDED."startDate", "endDate" = EXCLUDED."endDate", "nameZh" = EXCLUDED."nameZh",
  "nameEn" = EXCLUDED."nameEn", "region" = EXCLUDED."region", "industries" = EXCLUDED."industries",
  "prepWeeks" = EXCLUDED."prepWeeks", "source" = EXCLUDED."source";
