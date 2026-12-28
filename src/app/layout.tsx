import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

import { orgSchema, localSchema, siteName, siteUrl, ogImage } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import ClickHook from "@/components/ClickHook";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nextgenbookpublishers.com"),
  title: {
    default: "How to Publish a Book | NexGen Book Publishers",
    template: `%s | ${siteName}`,
  },
  description:
    "How to publish a book in the USA, from finished manuscript to a book readers can buy. Ghostwriting, editing, cover design, publishing and marketing under one roof. You keep every right and royalty.",
  keywords: [
    "how to publish a book",
    "publish my book",
    "self-publishing services",
    "book publishing companies USA",
    "ghostwriting services",
    "hire a ghostwriter",
    "book editing services",
    "book cover design services",
    "ebook publishing services",
    "book marketing services",
    "audiobook production services",
    "how much does it cost to publish a book",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.nextgenbookpublishers.com",
    siteName,
    title: "How to Publish a Book | NexGen Book Publishers",
    description:
      "From first draft to global distribution. You keep every right and every royalty.",
    images: [{ url: ogImage, width: 1251, height: 835, alt: "NexGen Book Publishers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Publish a Book | NexGen Book Publishers",
    description: "Ghostwriting, editing, cover design, publishing and marketing. You keep every right and royalty.",
    images: [ogImage],
  },
  verification: {
    // Old tag kept so any existing verification tied to it is not broken.
    // New tag verifies the property under Kelley Jackson in Search Console.
    google: ["U8umgHsbByMjxcJOCrT2vA9LZMwqe1syXf_Eyz7-OIo", "_qAO9jnFGVB6jvbA0JXZRzPoOAOWulLtTrIQ-IODdM8"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans">
        <JsonLd data={[orgSchema, localSchema]} />

        {children}
        <ClickHook />
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8K29YJKPN1"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8K29YJKPN1');
          `}
        </Script>
      </body>
    </html>
  );
}
