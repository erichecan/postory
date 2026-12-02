import { prisma } from "@/lib/db/client";

function validBrief(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value) && JSON.stringify(value).length <= 16000);
}

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "invalid_json" }, { status: 400 }); }
  if (!body || typeof body !== "object" || !validBrief((body as { wizardBrief?: unknown }).wizardBrief)) {
    return Response.json({ error: "invalid_brief" }, { status: 400 });
  }
  const draft = await prisma.leadBrief.create({ data: { wizardBrief: (body as { wizardBrief: Record<string, unknown> }).wizardBrief as never } });
  return Response.json({ id: draft.id }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
