import type { Metadata } from "next";
import { TestFlow } from "@/components/flow/TestFlow";
import { AppShell } from "@/components/shell/AppShell";

export const metadata: Metadata = { title: "New A/B test" };

export default function Page() {
  return (
    <AppShell active="library" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <TestFlow />
    </AppShell>
  );
}
