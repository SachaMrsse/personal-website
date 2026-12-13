// The site's public address, used for absolute links (sitemap, robots, social previews).
// Set NEXT_PUBLIC_SITE_URL to override it.
const PRODUCTION_URL = "https://sachamairesse.com";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL ? PRODUCTION_URL : "http://localhost:3000");
