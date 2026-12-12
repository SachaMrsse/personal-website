// The site's public address, used for absolute links (sitemap, robots, social previews).
// On Vercel it comes from the production domain; set NEXT_PUBLIC_SITE_URL to override it.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
