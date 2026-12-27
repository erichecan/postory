import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function getPublicProposalResponse(name: string) {
  const html = await readFile(join(process.cwd(), "public", `${name}.html`), "utf8");

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
