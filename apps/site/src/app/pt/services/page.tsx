import type { Metadata } from "next";
import { alternates } from "@/components/layout/RootShell";
import { ServicesView } from "@/components/services/ServicesView";
import { servicesCopy } from "@/i18n/services";

export const metadata: Metadata = { ...servicesCopy.pt.meta, alternates: alternates("pt", "/services") };

export default function ServicesPage() {
  return <ServicesView locale="pt" />;
}
