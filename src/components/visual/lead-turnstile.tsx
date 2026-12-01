"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window { turnstile?: { render: (element: HTMLElement, options: { sitekey: string; action: string; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void }) => string; reset?: (id?: string) => void; remove?: (widgetId: string) => void } }
}

export function LeadTurnstile() {
  const ref = useRef<HTMLDivElement>(null);
  const [token, setToken] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!ready || !ref.current || !sitekey || !window.turnstile) return;
    ref.current.replaceChildren();
    window.turnstile.render(ref.current, { sitekey, action: "website_lead", callback: setToken, "expired-callback": () => setToken(""), "error-callback": () => setToken("") });
  }, [ready]);
  return <div className="mt-4">
    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setReady(true)} />
    <div ref={ref} />
    <input type="hidden" name="cf-turnstile-response" value={token} />
    {!token && <small className="block text-muted-foreground">Complete the security check before submitting.</small>}
  </div>;
}
