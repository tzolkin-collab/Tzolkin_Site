import type { Metadata } from "next";
import { alternates } from "@/components/layout/RootShell";
import { StartView } from "@/components/start/StartView";
import { startCopy } from "@/i18n/start";

export const metadata: Metadata = { ...startCopy.pt.meta, alternates: alternates("pt", "/start") };

export default async function StartPage({ searchParams }: { searchParams: Promise<{ track?: string; for?: string }> }) {
  const { track, for: segment } = await searchParams;
  return <StartView locale="pt" track={track} segment={segment} />;
}
