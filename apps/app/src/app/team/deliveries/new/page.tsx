import type { Metadata } from "next";
import { DeliveryFlow } from "@/components/flow/DeliveryFlow";
import { AppShell, teamNav } from "@/components/shell/AppShell";

export const metadata: Metadata = { title: "Upload delivery · Team" };

export default async function Page({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  const { client } = await searchParams;
  return (
    <AppShell nav={teamNav} active="deliveries" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: 2 }} footer="Example data · phase 0">
      <DeliveryFlow initialClient={client} />
    </AppShell>
  );
}
