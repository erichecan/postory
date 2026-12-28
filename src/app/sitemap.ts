import type { MetadataRoute } from "next";
import { VERTICAL_SLUGS } from "@/lib/verticals/config";

const SITE_URL = "https://postory.ca";

const INDEXABLE_PATHS = [
  "/services",
  "/plans",
  "/how-it-works",
  "/who-we-help",
  "/for-shops",
  "/for-partners",
  "/partners",
  "/about",
  "/our-work",
  "/our-work/beauty",
  "/our-work/contractor",
  "/our-work/electrician",
  "/our-work/nails",
  "/our-work/restaurant",
  "/our-work/roofer",
  "/website",
  "/seo",
  "/social",
  "/meetup",
  "/samples",
  "/calendar-preview",
  "/store",
  "/team",
  "/managed",
  "/privacy",
  "/terms",
  "/zh",
  "/zh/for-shops",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...INDEXABLE_PATHS, ...VERTICAL_SLUGS.map((slug) => `/for/${slug}`)];
  return paths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: path === "/zh" ? "weekly" : "monthly",
    priority: path === "/zh" ? 1 : path.startsWith("/for/") ? 0.8 : 0.6,
  }));
}
