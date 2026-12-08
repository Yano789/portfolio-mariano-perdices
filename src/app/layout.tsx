import type { Metadata, Viewport } from "next";
import { Playfair_Display, Newsreader, IBM_Plex_Mono, UnifrakturMaguntia } from "next/font/google";
import { site, person } from "@/data/profile";
import { ScrollFX } from "@/components/ScrollFX";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const flag = UnifrakturMaguntia({ subsets: ["latin"], weight: "400", variable: "--font-flag", display: "swap" });
const body = Newsreader({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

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
  themeColor: "#f1ead9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${flag.variable}`}>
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
