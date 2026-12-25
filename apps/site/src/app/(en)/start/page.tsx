import type { Metadata } from "next";
import { alternates } from "@/components/layout/RootShell";
import { StartView } from "@/components/start/StartView";
import { startCopy } from "@/i18n/start";

export const metadata: Metadata = { ...startCopy.en.meta, alternates: alternates("en", "/start") };

export default async function StartPage({ searchParams }: { searchParams: Promise<{ for?: string; plan?: string; need?: string }> }) {
  const { for: segment, plan, need } = await searchParams;
  return <StartView locale="en" segment={segment} plan={plan} need={need} />;
}
