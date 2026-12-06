import type { ReactNode } from "react";
import { RootShell, siteMetadata, viewport as sharedViewport } from "@/components/layout/RootShell";

export const metadata = siteMetadata("pt");
export const viewport = sharedViewport;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell locale="pt">{children}</RootShell>;
}
