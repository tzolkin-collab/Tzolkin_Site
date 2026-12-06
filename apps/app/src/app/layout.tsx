import type { Metadata, Viewport } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans-3",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Tzolkin Studio", template: "%s · Tzolkin Studio" },
  description: "Your creatives, results and orders with the Tzolkin team.",
  appleWebApp: { capable: true, title: "Tzolkin", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans3.variable}`}>
      <body className="antialiased selection:bg-[var(--ink)] selection:text-[var(--surface-0)]">
        {children}
      </body>
    </html>
  );
}
