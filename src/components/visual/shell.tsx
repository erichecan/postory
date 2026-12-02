"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Bell,
  ChevronDown,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Photo } from "./primitives";
import { logoutAction } from "@/lib/actions/auth";
const publicLinks = [
  ["Samples", "/samples"],
  ["For Shops", "/for-shops"],
  ["For Partners", "/for-partners"],
  ["How It Works", "/how-it-works"],
  ["About", "/about"],
];
const industryLinks = [
  ["All industries", "/who-we-help"],
  ["Restaurants & cafés", "/our-work/restaurant"],
  ["Nail studios", "/our-work/nails"],
  ["Electricians", "/our-work/electrician"],
  ["Roofers", "/our-work/roofer"],
  ["Beauty & wellness", "/our-work/beauty"],
  ["Other home services", "/our-work/contractor"],
];
const clientLinks = [
  ["Dashboard", "/dashboard"],
  ["My Campaign", "/my-campaign"],
  ["My content", "/my-content"],
  ["Marketing Calendar", "/calendar"],
  ["Restaurant Plans", "/restaurant/campaigns"],
  ["Advertising", "/ad-ops/portal"],
  ["My Brand", "/my-brand"],
];
export function VisualHeader({
  customer = false,
  demo = false,
  basePath,
  name = "",
  shop = "",
  localeControl,
  signedIn = false,
}: {
  customer?: boolean;
  demo?: boolean;
  basePath?: string;
  name?: string;
  shop?: string;
  localeControl?: ReactNode;
  signedIn?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [account, setAccount] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const prefix = basePath ?? (demo ? "/demo" : "");
  const links = customer ? clientLinks : publicLinks;
  const partnerPage = pathname === "/for-partners" || pathname === "/partners" || pathname.startsWith("/for-partners/");
  const applyPage = pathname === "/apply" || pathname === "/zh/apply";
  return (
    <header className={`ps-header ${customer ? "ps-customer-header" : ""}`}>
      <div className="ps-header-inner">
        <Logo href={customer ? prefix + "/dashboard" : "/"} />
        <nav
          className={`ps-nav ${open ? "ps-nav-open" : ""}`}
          aria-label={customer ? "Client navigation" : "Main navigation"}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setIndustriesOpen(false);
              setOpen(false);
              menuRef.current?.focus();
            }
          }}
        >
          {!customer && (
            <div className="ps-nav-dropdown">
              <button
                type="button"
                className={`ps-nav-dropdown-trigger ${pathname.startsWith("/our-work/") || pathname === "/who-we-help" ? "ps-nav-dropdown-active" : ""}`}
                aria-expanded={industriesOpen}
                aria-controls="ps-industry-menu"
                onClick={() => setIndustriesOpen(!industriesOpen)}
              >
                Who We Help <ChevronDown size={14} />
              </button>
              {industriesOpen && (
                <div className="ps-nav-dropdown-menu" id="ps-industry-menu">
                  {industryLinks.map(([label, url]) => (
                    <Link
                      key={url}
                      href={url}
                      onClick={() => {
                        setIndustriesOpen(false);
                        setOpen(false);
                      }}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
          {links.map(([label, url]) => (
            <Link
              key={url}
              href={prefix + url}
              onClick={() => setOpen(false)}
              aria-current={
                pathname === prefix + url ||
                pathname.startsWith(prefix + url + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
          {localeControl && <div className="ps-menu-locale">{localeControl}</div>}
        </nav>
        <div className="ps-header-actions">
          {customer ? (
            <>
              <Link
                className="ps-notification"
                href={prefix + "/dashboard#updates"}
                aria-label="Messages and updates"
              >
                <Bell size={23} />
                <i />
              </Link>
              <div className="ps-account">
                <button
                  onClick={() => setAccount(!account)}
                  aria-expanded={account}
                >
                  {demo ? (
                    <Photo name="avatar" className="ps-avatar" />
                  ) : (
                    <span
                      className="ps-avatar ps-avatar-initial"
                      aria-hidden="true"
                    >
                      {name.slice(0, 1)}
                    </span>
                  )}
                  <span>
                    <strong>{name}</strong>
                    <small>{shop}</small>
                  </span>
                  <ChevronDown size={16} />
                </button>
                {account && (
                  <div className="ps-account-menu">
                    <Link href={prefix + "/my-brand"}>My Brand</Link>
                    <Link href="/assessment">Help & Support</Link>
                    {demo ? (
                      <Link href="/">Back to website</Link>
                    ) : (
                      <form action={logoutAction}>
                        <button type="submit">Log Out</button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {!applyPage && <Link href={partnerPage ? "/apply?type=partner" : "/apply?type=shop"} className="ps-button ps-header-cta">
                {partnerPage ? "Book a Partner Call" : "Apply for an Experience"}
                <ArrowRight size={14} />
              </Link>}
              <Link
                className="ps-login"
                href={signedIn ? "/dashboard" : "/login"}
              >
                <UserRound size={13} />
                {signedIn ? "Dashboard" : "Client Login"}
              </Link>
            </>
          )}
          {localeControl && <div className="ps-header-locale">{localeControl}</div>}
          <button
            className="ps-menu"
            ref={menuRef}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function VisualFooter() {
  return (
    <footer className="ps-footer">
      <div>
        <Logo href="/" />
        <p>
          Social media management
          <br />
          for small and growing businesses.
        </p>
      </div>
      <nav aria-label="Footer navigation">
        {publicLinks.map(([n, p]) => (
          <Link href={p} key={p}>
            {n}
          </Link>
        ))}
      </nav>
      <div>
        <div className="ps-footer-social">Instagram · Facebook · TikTok</div>
        <p>
          <Link href="/legal/privacy">Privacy</Link> &nbsp;{" "}
          <Link href="/legal/terms">Terms</Link> &nbsp;{" "}
          <Link href="/assessment">Contact</Link>
          <br />© {new Date().getFullYear()} PoStory. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
