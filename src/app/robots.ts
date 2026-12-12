import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Search engines may index everything except the dev-only logo lab.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/lab" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
