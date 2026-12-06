import type { Metadata } from "next";
import { InvoiceFlow } from "@/components/flow/InvoiceFlow";
import { AppShell, teamNav } from "@/components/shell/AppShell";

export const metadata: Metadata = { title: "Create invoice · Team" };

export default async function Page({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  const { client } = await searchParams;
  return (
    <AppShell nav={teamNav} active="invoices" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: 2 }} footer="Example data · phase 0">
      <InvoiceFlow initialClient={client} />
    </AppShell>
  );
}
