import { VERTICAL_SLUGS, getVerticalConfig } from "@/lib/verticals/config";

export function getMissingVerticalCreativeEntries() {
  const missing: string[] = [];
  for (const slug of VERTICAL_SLUGS) {
    const vertical = getVerticalConfig(slug);
    if (!vertical || vertical.goals.length !== 6) { missing.push(`${slug}:expected-six-goals`); continue; }
    const ids = new Set<string>();
    for (const goal of vertical.goals) {
      if (ids.has(goal.id)) missing.push(`${slug}/${goal.id}:duplicate-goal`);
      ids.add(goal.id);
      const variants = [goal.creative, goal.creative.alternate];
      for (const [index, creative] of variants.entries()) {
        const variant = index === 0 ? "A" : "B";
        if (!creative.headline.trim() || !creative.description.trim() || !creative.copy.trim() || !creative.direction.trim() || !creative.approach.length || !creative.indicators.length) missing.push(`${slug}/${goal.id}/${variant}:incomplete`);
      }
    }
  }
  return missing;
}
