import type { MetadataRoute } from "next";

const SITE_URL = "https://brahmastack.com";

/** Primary routes for search engines (Next serves /sitemap.xml). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/testimonials",
    "/contact",
    "/privacy",
    "/terms",
  ] as const;

  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
