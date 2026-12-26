import { LandingPage } from "@/client/pages/home/LandingPage";
import type { Metadata } from "next";

const description = "Atendente com IA no WhatsApp, site e CRM para quem vende serviço ou produto. Preço e prazo antes de começar.";

export const metadata: Metadata = {
  title: { absolute: "TZOLKIN | Atendimento, site e CRM para quem vende" },
  description,
  alternates: { canonical: "https://sites.tzolkin.cloud/" },
  openGraph: {
    title: "TZOLKIN | Atendimento, site e CRM para quem vende",
    description,
    url: "https://sites.tzolkin.cloud/",
    siteName: "TZOLKIN",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "https://sites.tzolkin.cloud/og-image.jpg", width: 1200, height: 630, alt: "TZOLKIN" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TZOLKIN | Atendimento, site e CRM para quem vende",
    description,
    images: ["https://sites.tzolkin.cloud/og-image.jpg"],
  },
};

export default function Home() {
  return <LandingPage />;
}
