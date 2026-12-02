"use client";

import { useActionState } from "react";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { demoLoginAction } from "@/lib/actions/auth";
import { DEMO_PROFILE } from "@/lib/demo";

export function DemoLogin() {
  const [state, formAction, pending] = useActionState(demoLoginAction, undefined);
  const locale = useLocale();
  // i18n-allow: development-only demo labels are deliberately excluded from public locale resources.
  const copy = locale === "zh"
    ? { submit: "用演示店铺一键登录", pending: "正在进入…", hint: `${DEMO_PROFILE.shopName} · 开发演示账号`, divider: "或用邮箱 / 手机号登录" } // i18n-allow
    : { submit: "Try the demo shop", pending: "Signing in…", hint: `${DEMO_PROFILE.shopName} · Development demo account`, divider: "or log in with email / phone" };
  return (
    <form action={formAction} className="flex w-full max-w-sm flex-col gap-2">
      <Button type="submit" size="lg" className="h-11 text-[15px]" disabled={pending}>
        {pending ? copy.pending : copy.submit}
      </Button>
      <p className="text-center text-xs text-muted-foreground">{copy.hint}</p>
      {state?.error && <p className="rounded-md bg-destructive/15 px-3 py-2 text-sm text-destructive">{state.error}</p>}
      <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        {copy.divider}
        <span className="h-px flex-1 bg-border" />
      </div>
    </form>
  );
}
