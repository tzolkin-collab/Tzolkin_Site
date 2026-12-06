import { redirect } from "next/navigation";

/* Phase 0: example-data Home. Auth decides the landing route in phase 1. */
export default function Home() {
  redirect("/login");
}
