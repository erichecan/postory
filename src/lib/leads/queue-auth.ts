export type QueueTokenPayload = { email?: string; email_verified?: boolean };
export type QueueTokenVerifier = (token: string, audience: string) => Promise<QueueTokenPayload | null>;

export async function isAuthorizedQueueCall(authorization: string | null, audience: string, serviceAccount: string, verify: QueueTokenVerifier) {
  if (!audience.trim() || !serviceAccount.trim()) return false;
  const match = /^Bearer\s+(.+)$/i.exec(authorization ?? "");
  if (!match) return false;
  try {
    const payload = await verify(match[1], audience);
    return payload?.email === serviceAccount && payload.email_verified === true;
  } catch {
    return false;
  }
}
