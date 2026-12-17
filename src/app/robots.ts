import type { MetadataRoute } from "next";
import { BRAND_PROFILE } from "@/data/portfolioData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BRAND_PROFILE.siteUrl}/sitemap.xml`,
  };
}
