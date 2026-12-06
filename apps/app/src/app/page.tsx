import { redirect } from "next/navigation";

/* Phase 0: the app only ships its design system. */
export default function Home() {
  redirect("/design-system");
}
