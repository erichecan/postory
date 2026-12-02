import "server-only";

export type CampaignMail = { to: string; subject: string; text: string };

/**
 * Separate cold-outreach transport. It never reads Resend settings.
 * Configure a dedicated provider endpoint, credential and a sender on postorydaily.ca.
 */
export async function sendCampaignMail(mail: CampaignMail): Promise<void> {
  const endpoint = process.env.MARKETING_MAIL_API_URL?.trim();
  const apiKey = process.env.MARKETING_MAIL_API_KEY;
  const from = process.env.MARKETING_MAIL_FROM?.trim();
  if (!endpoint || !apiKey || !from || !/@postorydaily\.ca$/i.test(from.match(/<([^>]+)>/)?.[1] ?? from)) {
    throw new Error("dedicated_postorydaily_mail_transport_not_configured");
  }
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text }),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`marketing_mail_provider_http_${response.status}`);
}
