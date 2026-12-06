import type { Metadata } from "next";
import { InboxView } from "@/components/team/InboxView";

export const metadata: Metadata = { title: "Inbox · Team" };

export default function TeamInboxPage() {
  return <InboxView />;
}
