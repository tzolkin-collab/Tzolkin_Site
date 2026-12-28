import type { Metadata } from "next";
import { alternates } from "@/components/layout/RootShell";
import { ServicesView } from "@/components/services/ServicesView";
import { servicesCopy } from "@/i18n/services";

export const metadata: Metadata = { ...servicesCopy.en.meta, alternates: alternates("en", "/services") };

export default function ServicesPage() {
  return <ServicesView locale="en" />;
}
