import type { Metadata } from "next";
import { AppShell, teamNav } from "@/components/shell/AppShell";
import { Members } from "@/components/team/Members";

export const metadata: Metadata = { title: "Team · Team" };

export default function TeamMembersPage() {
  return (
    <AppShell nav={teamNav} active="team" brand={{ name: "Tzolkin team", organization: "Gustavo · Admin" }} unread={{ inbox: 2 }} footer="Example data · phase 0">
      <Members />
    </AppShell>
  );
}
