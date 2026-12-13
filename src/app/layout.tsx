import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { type ReactNode } from "react";
import "@src/styles/fonts.css";
import "@src/styles/globals.css";
import { Toaster } from "@src/components/ui/sonner";
import DefaultLayout from "@src/layouts/DefaultLayout";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_METADATA.url),
  title: {
    default: SITE_METADATA.title,
    template: "%s | MP Facilities Ltd",
  },
  description: SITE_METADATA.description,
  keywords: [
    "MP Facilities Ltd",
    "Diesel Generator Services Nigeria",
    "Air Conditioner Maintenance Lagos Abuja",
    "Facility Management Nigeria",
    "MP-X Motor Services",
    "Chiller Maintenance Nigeria",
    "MEP Installations Nigeria",
  ],
  authors: [{ name: SITE_METADATA.name, url: SITE_METADATA.url }],
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: SITE_METADATA.url,
    siteName: SITE_METADATA.name,
    images: [
      {
        url: "/images/hero/mp-services-man.webp",
        width: 1200,
        height: 630,
        alt: "MP Facilities Ltd — Engineering & Facility Management",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  icons: {
    icon: "/images/logo/mp-logo.jpeg",
    apple: "/images/logo/mp-logo.jpeg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f57fb",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="font-sans antialiased">
      <body className="min-h-screen bg-background text-foreground">
        <DefaultLayout>{children}</DefaultLayout>
        <Toaster position="bottom-right" richColors />
        <Script
          src="https://sync-bot-server.onrender.com/api/flow/embed/Mp%20Facilities%20Limited"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
