import type { Metadata, Viewport } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { Analytics } from "@/components/analytics/Analytics";
import { THEME_COLOR, themeScript } from "@/lib/theme";
import { base, homeCopy, htmlLang, type Locale } from "@/i18n/home";

const outfit = Outfit({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font-outfit", display: "swap" });
const sourceSans3 = Source_Sans_3({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-source-sans-3", display: "swap" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: THEME_COLOR.light };

/** Language alternates for a path that exists in both languages ("" for the home, "/start"). */
export const alternates = (locale: Locale, path = ""): Metadata["alternates"] => ({
  canonical: `${base[locale]}${path}` || "/",
  languages: { en: path || "/", "pt-BR": `/pt${path}`, "x-default": path || "/" },
});

export const siteMetadata = (locale: Locale): Metadata => ({ ...homeCopy[locale].meta, alternates: alternates(locale) });

/** The document shell shared by both languages; each language has its own root layout so `lang` is right. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} data-theme="light" className={`${outfit.variable} ${sourceSans3.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--ink)] selection:text-[var(--surface-0)]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
