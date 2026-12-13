import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import { ContactDock } from "@/components/contact-dock";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Sacha Mairesse", template: "%s · Sacha Mairesse" },
  description:
    "Sacha Mairesse: final-year Master student at NEOMA and Shanghai University, co-founder of Antoo. Looking for a 6-month internship from February 2027, in tech or venture capital.",
  openGraph: {
    title: "Sacha Mairesse",
    description: "Startups, tech and venture capital. Looking for a 6-month internship from February 2027.",
    type: "website",
  },
};

// Runs before first paint: marks JS as on and applies the saved language.
const bootScript = `try{var d=document.documentElement;d.classList.add("js");var l=localStorage.getItem("lang");if(l==="fr"||l==="zh-Hans")d.lang=l}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {children}
        <ContactDock />
      </body>
    </html>
  );
}
