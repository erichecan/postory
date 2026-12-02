import "server-only";
import type { Quality } from "@/components/create/studio-options";
import { fakeProvider } from "./fake-provider";
import { openAiImageProvider } from "./openai-image-provider";
import type { ImageProvider } from "./types";

export { ProviderError } from "./types";

const COST_ESTIMATE_MICROS: Record<Quality, number> = { standard: 120_000, hd: 250_000 };

export function estimateCostMicros(quality: Quality) {
  return COST_ESTIMATE_MICROS[quality];
}

export function dailyCostCapMicros() {
  const usd = Number(process.env.AI_DAILY_COST_CAP_USD ?? "50");
  return Math.round((Number.isFinite(usd) && usd >= 0 ? usd : 50) * 1_000_000);
}

export function getImageProvider(): ImageProvider {
  const name = process.env.AI_PROVIDER ?? (process.env.NODE_ENV === "production" ? "" : "fake");
  if (!name) throw new Error("AI_PROVIDER is required in production");
  if (name === "fake") {
    if (process.env.NODE_ENV === "production") throw new Error("AI_PROVIDER=fake is not allowed in production");
    return fakeProvider;
  }
  if (name === "openai") return openAiImageProvider;
  throw new Error(`AI_PROVIDER=${name} is not wired up yet`);
}
