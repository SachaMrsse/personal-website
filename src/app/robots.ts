import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Search engines may index every page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
