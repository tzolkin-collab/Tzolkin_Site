import type { Metadata } from "next";
import { PublishFlow } from "@/components/flow/PublishFlow";
import { AppShell } from "@/components/shell/AppShell";

export const metadata: Metadata = { title: "Publish" };

export default function Page() {
  return (
    <AppShell active="library" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <PublishFlow />
    </AppShell>
  );
}
