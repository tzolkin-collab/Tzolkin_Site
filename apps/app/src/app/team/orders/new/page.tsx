import type { Metadata } from "next";
import { OrderFlow } from "@/components/flow/OrderFlow";
import { AppShell, teamNav } from "@/components/shell/AppShell";

export const metadata: Metadata = { title: "New order · Team" };

export default async function Page({ searchParams }: { searchParams: Promise<{ client?: string }> }) {
  const { client } = await searchParams;
  return (
    <AppShell nav={teamNav} active="orders" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: 2 }} footer="Example data · phase 0">
      <OrderFlow initialClient={client} />
    </AppShell>
  );
}
