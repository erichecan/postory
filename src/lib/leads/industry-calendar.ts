import type { CalendarIndustry } from "@/generated/prisma/client";
import type { VerticalSlug } from "@/lib/verticals/config";

export const CALENDAR_INDUSTRY_BY_VERTICAL: Record<VerticalSlug, CalendarIndustry> = {
  sushi: "FOOD_TAKEAWAY",
  nails: "BEAUTY_HAIR",
  roofing: "ROOFING",
  accounting: "ACCOUNTING",
  fitness: "FITNESS",
  retail: "RETAIL",
};

export function getCalendarIndustry(vertical: string): CalendarIndustry | null {
  return Object.prototype.hasOwnProperty.call(CALENDAR_INDUSTRY_BY_VERTICAL, vertical)
    ? CALENDAR_INDUSTRY_BY_VERTICAL[vertical as VerticalSlug]
    : null;
}
