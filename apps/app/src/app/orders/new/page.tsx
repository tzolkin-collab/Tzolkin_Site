import type { Metadata } from "next";
import { RequestFlow } from "@/components/flow/RequestFlow";
import { AppShell } from "@/components/shell/AppShell";

export const metadata: Metadata = { title: "New request" };

export default function Page() {
  return (
    <AppShell active="orders" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <RequestFlow />
    </AppShell>
  );
}
