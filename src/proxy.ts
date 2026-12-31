import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth/token";
import { isLoopbackHost, isVideoLabLocalAccessEnabled } from "@/lib/auth/video-lab-local-access";

const PUBLIC_PATHS = ["/", "/login", "/register", "/plans", "/privacy", "/terms", "/forgot-password", "/reset-password", "/calendar-preview", "/services", "/website", "/seo", "/sem", "/social-media", "/meetups", "/who-we-help", "/our-work", "/samples", "/for-shops", "/for-partners", "/apply", "/how-it-works", "/about", "/assessment", "/low-season", "/idearise", "/store", "/team", "/managed", "/sitemap.xml", "/robots.txt", "/skina.html", "/skina-harmonyca", "/skina-hamonyca", "/inblack", "/emerald", "/bellebeaute", "/sonia", "/midas", "/beauty-medical"];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (["/zh", "/zh/website", "/zh/seo", "/zh/social-media", "/zh/meetups", "/website", "/seo", "/social", "/social-media", "/meetup", "/meetups", "/samples"].includes(pathname)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-postory-chinese-page", "1");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  const isPublic =
    PUBLIC_PATHS.includes(pathname) ||
    pathname === "/zh" ||
    pathname.startsWith("/zh/") ||
    pathname === "/nails/login" ||
    pathname === "/nails/demo" ||
    pathname === "/demo" ||
    pathname.startsWith("/legal/") ||
    pathname.startsWith("/our-work/") ||
    pathname.startsWith("/resources/") ||
    pathname.startsWith("/demo/") ||
    ["/for/sushi", "/for/nails", "/for/roofing", "/for/accounting", "/for/fitness", "/for/retail"].includes(pathname.replace(/\/$/, "")) ||
    pathname === "/partners" ||
    pathname === "/partners/demo" ||
    pathname.startsWith("/partners/trial") ||
    pathname === "/restaurant/request" ||
    /^\/restaurant\/request\/[a-f0-9]{48}$/.test(pathname);

  const localVideoTool = (["/admin/video-lab", "/admin/marketing-plan"].includes(pathname) || pathname.startsWith("/admin/marketing-plan/"))
    && isVideoLabLocalAccessEnabled()
    && isLoopbackHost(request.headers.get("x-forwarded-host") ?? request.headers.get("host"));

  if (!session && !isPublic && !localVideoTool) {
    const url = new URL(pathname === "/nails" || pathname.startsWith("/nails/") ? "/nails/login" : "/login", request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|api/|assets/|visual/|brand/|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp)$).*)"],
};
