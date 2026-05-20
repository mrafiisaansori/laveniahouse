import type { Metadata } from "next";
import { Cormorant_Garamond, Sora } from "next/font/google";
import logoImage from "@/app/logo.png";

import "./globals.css";
import { siteConfig } from "@/data/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Lavenia House | Hunian Modern & Investasi Properti Premium",
    template: "%s | Lavenia House",
  },
  description: siteConfig.description,
  applicationName: "Lavenia House",
  keywords: [
    "Lavenia House",
    "properti premium",
    "landing page properti",
    "rumah modern",
    "investasi properti",
    "developer perumahan",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lavenia House | Hunian Modern & Investasi Properti Premium",
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    siteName: "Lavenia House",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: logoImage.src,
        width: 1200,
        height: 630,
        alt: "Lavenia House",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lavenia House | Hunian Modern & Investasi Properti Premium",
    description: siteConfig.description,
    images: [logoImage.src],
  },
  icons: {
    icon: logoImage.src,
    shortcut: logoImage.src,
    apple: logoImage.src,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${sora.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
