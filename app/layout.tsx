import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/data/settings";

import "./globals.css";

/*
 * Site fonts. To change the font family everywhere, swap these imports;
 * globals.css maps them to --font-body / --font-heading / --font-code.
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Used only for code in blog posts and the dashboard, so it is fetched
  // when a page actually shows code instead of being preloaded everywhere.
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#05090c",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: settings.siteName,
    title: {
      default: settings.defaultTitle,
      template: settings.titleTemplate.includes("%s") ? settings.titleTemplate : `%s | ${settings.siteName}`,
    },
    description: settings.defaultDescription,
    keywords: settings.defaultKeywords,
    openGraph: {
      siteName: settings.siteName,
      locale: siteConfig.locale,
      type: "website",
      images: [{ url: settings.defaultOgImage }],
    },
    twitter: { card: "summary_large_image" },
    verification: {
      ...(settings.googleVerification ? { google: settings.googleVerification } : {}),
      ...(settings.bingVerification ? { other: { "msvalidate.01": settings.bingVerification } } : {}),
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
