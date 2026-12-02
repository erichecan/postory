import { ProviderError } from "@/lib/ai/types";

export async function generateWithRetry<T>(generate: () => Promise<T>, wait: (ms: number) => Promise<void> = (ms) => new Promise((resolve) => setTimeout(resolve, ms))) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try { return await generate(); }
    catch (error) {
      lastError = error;
      if (error instanceof ProviderError && error.code === "rejected") throw error;
      if (attempt < 2) await wait(250 * 2 ** attempt);
    }
  }
  throw lastError;
}
