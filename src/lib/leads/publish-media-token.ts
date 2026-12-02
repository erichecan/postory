import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

const MAX_TTL_SECONDS = 10 * 60;

function signature(postId: string, expires: number, secret: string) {
  return createHmac("sha256", secret).update(`${postId}\n${expires}`).digest("base64url");
}

export function createLeadPublishMediaToken(postId: string, secret: string, now = Math.floor(Date.now() / 1000)) {
  const expires = now + 5 * 60;
  return { expires, sig: signature(postId, expires, secret) };
}

export function verifyLeadPublishMediaToken(input: { postId: string; expires: number; sig: string }, secret: string, now = Math.floor(Date.now() / 1000)) {
  if (!secret || !Number.isSafeInteger(input.expires) || input.expires <= now || input.expires > now + MAX_TTL_SECONDS || !/^[A-Za-z0-9_-]{43}$/.test(input.sig)) return false;
  const expected = Buffer.from(signature(input.postId, input.expires, secret));
  const actual = Buffer.from(input.sig);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
