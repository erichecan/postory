import { OAuth2Client } from "google-auth-library";
import { processNextLeadImageJob } from "@/lib/leads/image-job-runner";
import { isAuthorizedQueueCall } from "@/lib/leads/queue-auth";
import { processNextLeadWorkspacePublication } from "@/lib/leads/publish-runner";

export const maxDuration = 300;
const googleAuth = new OAuth2Client();

export async function POST(request: Request) {
  const expectedAudience = process.env.APP_URL?.trim().replace(/\/$/, "");
  const expectedServiceAccount = process.env.LEAD_QUEUE_SCHEDULER_SA?.trim();
  const authorized = await isAuthorizedQueueCall(request.headers.get("authorization"), expectedAudience ?? "", expectedServiceAccount ?? "", async (token, audience) => {
    const ticket = await googleAuth.verifyIdToken({ idToken: token, audience });
    const payload = ticket.getPayload();
    return payload ? { email: payload.email, email_verified: payload.email_verified } : null;
  });
  if (!authorized) return Response.json({ ok: false }, { status: 401 });

  const imageResult = await processNextLeadImageJob();
  const publishResult = await processNextLeadWorkspacePublication();
  return Response.json({ ok: true, image: imageResult, publication: publishResult }, { status: 200 });
}
