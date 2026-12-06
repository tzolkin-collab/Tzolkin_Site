import type { ReactNode } from "react";
import { RootShell, siteMetadata, viewport as sharedViewport } from "@/components/layout/RootShell";

export const metadata = siteMetadata("en");
export const viewport = sharedViewport;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
