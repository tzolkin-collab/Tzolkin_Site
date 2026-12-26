import type { Metadata } from "next";
import { alternates } from "@/components/layout/RootShell";
import { PlansView } from "@/components/plans/PlansView";
import { homeCopy } from "@/i18n/home";

export const metadata: Metadata = { ...homeCopy.pt.plans.meta, alternates: alternates("pt", "/plans") };

export default function PlansPage() {
  return <PlansView locale="pt" />;
}
