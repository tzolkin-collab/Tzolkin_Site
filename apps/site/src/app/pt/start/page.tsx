import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { alternates } from "@/components/layout/RootShell";
import { StartView } from "@/components/start/StartView";
import { TECH_URL } from "@/data/contact";
import { startCopy } from "@/i18n/start";

export const metadata: Metadata = { ...startCopy.pt.meta, alternates: alternates("pt", "/start") };

export default async function StartPage({ searchParams }: { searchParams: Promise<{ for?: string; plan?: string }> }) {
  const { for: segment, plan } = await searchParams;
  // Links already shared for systems keep working.
  if (segment === "system") redirect(TECH_URL);
  return <StartView locale="pt" segment={segment} plan={plan} />;
}
