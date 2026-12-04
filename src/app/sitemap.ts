import type { MetadataRoute } from "next";
import { BRAND_PROFILE } from "@/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/expertise",
    "/case-studies",
    "/insights",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${BRAND_PROFILE.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
