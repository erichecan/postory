"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "postory-industry-brief-submit-v1";

export function LeadWizardFields({ initialBrief = "", briefId = "" }: { initialBrief?: string; briefId?: string }) {
  const [brief, setBrief] = useState(initialBrief);
  useEffect(() => {
    const value = initialBrief || sessionStorage.getItem(STORAGE_KEY) || "";
    setBrief(value);
    if (!value) return;
    try {
      const parsed = JSON.parse(value) as { business?: string; vertical?: string };
      const form = document.querySelector<HTMLFormElement>('form[action="/api/leads"]');
      form?.addEventListener("submit", () => sessionStorage.removeItem(STORAGE_KEY), { once: true });
      const business = form?.elements.namedItem("business");
      if (business instanceof HTMLInputElement && !business.value) business.value = parsed.business ?? "";
      const industry = form?.elements.namedItem("industry");
      if (industry instanceof HTMLSelectElement && parsed.vertical) {
        if (![...industry.options].some((option) => option.value === parsed.vertical)) industry.add(new Option(parsed.vertical, parsed.vertical));
        industry.value = parsed.vertical;
      }
    } catch { sessionStorage.removeItem(STORAGE_KEY); }
  }, [initialBrief]);
  return <><input type="hidden" name="wizardBrief" value={brief} /><input type="hidden" name="leadBriefId" value={briefId} /></>;
}

export function rememberLeadWizardBrief(value: string) {
  sessionStorage.setItem(STORAGE_KEY, value);
}
