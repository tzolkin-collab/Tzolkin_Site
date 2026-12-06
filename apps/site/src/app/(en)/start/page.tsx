import type { Metadata } from "next";
import { alternates } from "@/components/layout/RootShell";
import { StartView } from "@/components/start/StartView";
import { startCopy } from "@/i18n/start";

export const metadata: Metadata = { ...startCopy.en.meta, alternates: alternates("en", "/start") };

export default async function StartPage({ searchParams }: { searchParams: Promise<{ track?: string; for?: string }> }) {
  const { track, for: segment } = await searchParams;
  return <StartView locale="en" track={track} segment={segment} />;
}
