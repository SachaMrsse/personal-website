import type { MetadataRoute } from "next";
import { sections } from "@/lib/sections";
import { siteUrl } from "@/lib/site";

// Every public page, for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...sections.map((s) => ({ url: `${siteUrl}${s.href}`, priority: 0.8 })),
  ];
}
