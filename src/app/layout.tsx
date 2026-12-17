import type { Metadata } from "next";
import Script from "next/script";
import { InstallPrompt } from "@/components/install-prompt";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CONSENT_DEFAULT_SCRIPT } from "@/lib/consent";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/get-locale";
import { LocaleProvider } from "@/i18n/use-locale";
import {
  PADEL1_ICON_VERSION,
  STORE_CANONICAL_ORIGIN,
} from "@/lib/boost-store/store-host";
import { isStoreHostRequest } from "@/lib/boost-store/store-host-server";
/* Self-hosted fonts — avoid next/font/google (Netlify CI egress breaks Google Fonts fetch). */
import "@fontsource/syne/latin-600.css";
import "@fontsource/syne/latin-700.css";
import "@fontsource/syne/latin-800.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
/* Padel1 Store — same stack as padel1.app Player landing. */
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const isStore = await isStoreHostRequest();
  const dict = getDictionary(locale);

  if (isStore) {
    const s = dict.store;
    const iconV = PADEL1_ICON_VERSION;
    return {
      metadataBase: new URL(STORE_CANONICAL_ORIGIN),
      title: s.metaTitle,
      description: s.metaDescription,
      applicationName: "Padel1 Store",
      themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#DC2626" },
        { media: "(prefers-color-scheme: dark)", color: "#DC2626" },
      ],
      appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "Padel1 Store",
      },
      formatDetection: {
        telephone: false,
      },
      icons: {
        // Prefer brand paths; /favicon.ico on this host is rewritten to Padel1.
        icon: [
          {
            url: `/favicon.ico?v=${iconV}`,
            type: "image/x-icon",
            sizes: "any",
          },
          {
            url: `/brand/padel1/favicon.png?v=${iconV}`,
            type: "image/png",
            sizes: "192x192",
          },
          {
            url: `/brand/padel1/icon-192.png?v=${iconV}`,
            type: "image/png",
            sizes: "192x192",
          },
          {
            url: `/brand/padel1/icon-512.png?v=${iconV}`,
            type: "image/png",
            sizes: "512x512",
          },
          {
            url: `/brand/padel1/icon.png?v=${iconV}`,
            type: "image/png",
            sizes: "500x500",
          },
        ],
        apple: [
          {
            url: `/brand/padel1/apple-touch-icon.png?v=${iconV}`,
            type: "image/png",
            sizes: "180x180",
          },
        ],
        shortcut: `/brand/padel1/icon-192.png?v=${iconV}`,
      },
      openGraph: {
        title: s.metaTitle,
        description: s.metaDescription,
        url: STORE_CANONICAL_ORIGIN,
        siteName: "Padel1 Store",
        images: [{ url: `/brand/padel1/icon-512.png?v=${iconV}` }],
      },
      twitter: {
        card: "summary",
        title: s.metaTitle,
        description: s.metaDescription,
        images: [`/brand/padel1/icon-512.png?v=${iconV}`],
      },
      other: {
        "mobile-web-app-capable": "yes",
      },
    };
  }

  const t = dict.meta;
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://sportsevents.app"
    ),
    title: t.siteTitle,
    description: t.siteDescription,
    applicationName: "SportsEvents.app",
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "SportsEvents",
    },
    formatDetection: {
      telephone: false,
    },
    icons: {
      // Cache-bust: Netlify Durable can keep prior favicon/icon bytes for a long time.
      // v=20261217newlogo — SE mark from the new official logo (Carlos, 2026-12-17).
      icon: [
        {
          url: "/favicon.ico?v=20261217newlogo",
          type: "image/x-icon",
          sizes: "any",
        },
        {
          url: "/brand/icon-192.png?v=20261217newlogo",
          type: "image/png",
          sizes: "192x192",
        },
        {
          url: "/brand/icon-512.png?v=20261217newlogo",
          type: "image/png",
          sizes: "512x512",
        },
        {
          url: "/brand/icon.png?v=20261217newlogo",
          type: "image/png",
          sizes: "512x512",
        },
      ],
      apple: [
        {
          url: "/brand/apple-touch-icon.png?v=20261217newlogo",
          type: "image/png",
          sizes: "180x180",
        },
      ],
      shortcut: "/brand/icon-192.png?v=20261217newlogo",
    },
    openGraph: {
      title: t.siteTitle,
      description: t.siteDescription,
      images: [{ url: "/brand/og-logo.png", width: 1200, height: 630 }],
    },
    other: {
      "mobile-web-app-capable": "yes",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Script
          id="consent-defaults"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }}
        />
        <LocaleProvider locale={locale}>
          <ConsentProvider>
            {children}
            <InstallPrompt />
          </ConsentProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

/** Evita HTML estático com locale errado (cookie / prerender). */
export const dynamic = 'force-dynamic'
