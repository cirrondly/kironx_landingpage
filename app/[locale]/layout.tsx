import "../globals.css";
import type { Metadata } from "next";
import { LayoutContent } from "./LayoutContent";
import {NextIntlClientProvider} from 'next-intl';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : "https://kironx.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KironX – Organic Growth Intelligence for X",
    template: "%s | KironX",
  },
  description:
    "It helps you grow your account by understanding who you are, what you talk about, and where you should engage, without bots, spam, or automation.",
  applicationName: "KironX",
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/icon", type: "image/png", sizes: "64x64" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: [
      { url: "/icon", type: "image/png", sizes: "64x64" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icon", type: "image/png", sizes: "64x64" }],
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "KironX",
    title: "KironX – Organic Growth Intelligence for X",
    description:
      "Grow your X account by understanding who you are, what you talk about, and where you should engage — without bots, spam, or automation.",
    images: [
      {
        url: `${siteUrl}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "KironX – Organic Growth Intelligence for X",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kironXapp",
    title: "KironX – Organic Growth Intelligence for X",
    description:
      "Grow your X account by understanding who you are, what you talk about, and where you should engage — without bots, spam, or automation.",
    images: [`${siteUrl}/opengraph-image.png`],
  },
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const supportedLocales = ['en-US'];
  const localeSafe = supportedLocales.includes(locale) ? locale : 'en-US';


  return (
    <html lang={localeSafe}>
      <body className="min-h-screen bg-stone-950">
        <NextIntlClientProvider>
          <LayoutContent>{children}</LayoutContent>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

