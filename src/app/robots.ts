import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/demo/", "/nails/", "/partners/clients", "/partners/trial", "/restaurant/request", "/apply", "/assessment", "/login", "/register"],
    },
    sitemap: "https://postory.ca/sitemap.xml",
  };
}
