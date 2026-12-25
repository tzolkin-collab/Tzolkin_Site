import type { Metadata } from "next";
import { CrmIaPage } from "@/client/pages/crm-ia/CrmIaPage";

const URL = "https://sites.tzolkin.cloud/crm-com-ia";
const title = "CRM com IA para equipes comerciais | TZOLKIN";
const description =
  "CRM com IA integrado: recebe a oportunidade, organiza o contexto, registra os dados e encaminha ao responsável. Suíte Integrada de dois meses, com valor apresentado na proposta.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: URL },
  openGraph: {
    title,
    description,
    url: URL,
    siteName: "TZOLKIN",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "https://sites.tzolkin.cloud/og-image.jpg", width: 1200, height: 630, alt: "TZOLKIN" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://sites.tzolkin.cloud/og-image.jpg"],
  },
};

// Apenas dados verdadeiros: sem avaliações, sem notas.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CRM com IA (Suíte Integrada)",
  description,
  url: URL,
  provider: { "@type": "Organization", name: "TZOLKIN", url: "https://sites.tzolkin.cloud" },
  areaServed: "BR",
  offers: {
    "@type": "Offer",
    description: "Dois meses. Infraestrutura e serviços externos discriminados na proposta.",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CrmIaPage />
    </>
  );
}
