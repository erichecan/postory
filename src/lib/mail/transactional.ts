import "server-only";

export type TransactionalMail = { to: string; subject: string; text: string };

export async function sendTransactionalMail(mail: TransactionalMail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM ?? "PoStory <no-reply@postory.ca>";
  if (!key) {
    if (process.env.NODE_ENV === "production") {
      console.warn("[mail] RESEND_API_KEY is not configured; transactional email was not sent");
      throw new Error("RESEND_API_KEY is not configured");
    }
    console.info(`[mail:dev] to=${mail.to} subject=${mail.subject}\n${mail.text}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text }),
  });
  if (!res.ok) throw new Error(`mail send failed: ${res.status}`);
}
