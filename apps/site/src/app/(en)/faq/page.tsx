import type { Metadata } from "next";
import { FaqView } from "@/components/faq/FaqView";
import { alternates } from "@/components/layout/RootShell";
import { faqCopy } from "@/i18n/faq";

export const metadata: Metadata = { ...faqCopy.en.meta, alternates: alternates("en", "/faq") };

export default function FaqPage() {
  return <FaqView locale="en" />;
}
