import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { alternates } from "@/components/layout/RootShell";
import { StartView } from "@/components/start/StartView";
import { TECH_INFO } from "@/data/contact";
import { startCopy } from "@/i18n/start";

export const metadata: Metadata = { ...startCopy.pt.meta, alternates: alternates("pt", "/start") };

export default async function StartPage({ searchParams }: { searchParams: Promise<{ for?: string; plan?: string; service?: string }> }) {
  const { for: segment, plan, service } = await searchParams;
  // Links already shared for systems keep working.
  if (segment === "system") redirect(TECH_INFO);
  return <StartView locale="pt" segment={segment} plan={plan} service={service} />;
}
