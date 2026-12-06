import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InboxView } from "@/components/team/InboxView";
import { threadOf, threads } from "@/lib/example-threads";

export const metadata: Metadata = { title: "Inbox · Team" };

export function generateStaticParams() {
  return threads.map((t) => ({ slug: t.slug }));
}

export default async function TeamInboxThreadPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!threadOf(slug)) notFound();
  return <InboxView selected={slug} />;
}
