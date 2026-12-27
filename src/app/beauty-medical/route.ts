import { getPublicProposalResponse } from "@/lib/public-proposal-page";

export const runtime = "nodejs";

export async function GET() {
  return getPublicProposalResponse("beauty-medical");
}
