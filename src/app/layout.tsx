import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import { site, person } from "@/data/profile";
import { ScrollFX } from "@/components/ScrollFX";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["wdth"],
  display: "swap",
});
const body = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${person.name} (${person.nickname})`, template: `%s | ${person.name}` },
  description: site.description,
  openGraph: {
    title: `${person.name} (${person.nickname})`,
    description: site.description,
    url: site.url,
    siteName: person.name,
    locale: "en_US",
    type: "website",
    images: [{ url: person.avatar, width: 800, height: 800, alt: person.name }],
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f6f4" },
    { media: "(prefers-color-scheme: dark)", color: "#070d10" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="scroll-progress" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        {children}
        <ScrollFX />
      </body>
    </html>
  );
}
