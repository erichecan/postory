export type LeadNotificationKind = "operations" | "customer";
export type LeadNotification = { kind: LeadNotificationKind; to: string; subject: string; text: string | ((leadId: string) => string) };
export type LeadMail = Pick<LeadNotification, "to" | "subject" | "text">;

export type LeadNotificationDependencies<TData, TLead extends { id: string }> = {
  createLead(data: TData): Promise<TLead>;
  sendMail(mail: LeadMail): Promise<void>;
  markSent(id: string, kind: LeadNotificationKind): Promise<void>;
  recordFailures(id: string, failures: string[]): Promise<void>;
  logFailure(id: string, kind: LeadNotificationKind, reason: string): void;
};

function failureReason(error: unknown) {
  if (!(error instanceof Error)) return "send_failed";
  if (error.message === "RESEND_API_KEY is not configured") return "resend_key_missing";
  const status = error.message.match(/\b(4\d\d|5\d\d)\b/)?.[1];
  return status ? `resend_http_${status}` : "send_failed";
}

/** Persist the lead before any outbound side effect. Notification failures are retryable. */
export async function persistLeadAndNotify<TData, TLead extends { id: string }>(
  data: TData,
  notifications: LeadNotification[],
  dependencies: LeadNotificationDependencies<TData, TLead>,
) {
  const lead = await dependencies.createLead(data);
  const failures: string[] = [];
  const sent: LeadNotificationKind[] = [];

  for (const notification of notifications) {
    try {
      await dependencies.sendMail({ ...notification, text: typeof notification.text === "function" ? notification.text(lead.id) : notification.text });
      await dependencies.markSent(lead.id, notification.kind);
      sent.push(notification.kind);
    } catch (error) {
      const reason = failureReason(error);
      dependencies.logFailure(lead.id, notification.kind, reason);
      failures.push(`${notification.kind}:${reason}`);
    }
  }

  if (failures.length) {
    await dependencies.recordFailures(lead.id, failures).catch(() => {
      dependencies.logFailure(lead.id, "operations", "notification_status_save_failed");
    });
  }

  return { lead, sent, failures };
}
