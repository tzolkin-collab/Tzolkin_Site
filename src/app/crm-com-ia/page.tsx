import type { Metadata } from "next";
import { CrmIaPage } from "@/client/pages/crm-ia/CrmIaPage";

const URL = "https://sites.tzolkin.cloud/crm-com-ia";
const title = "Site com CRM para quem vende serviço | TZOLKIN";
const description =
  "Site e CRM para organizar contatos, orçamentos e próximos passos. A partir de R$ 7.900 + R$ 590 por mês, em 30 dias úteis.";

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
  name: "Site com CRM",
  description,
  url: URL,
  provider: { "@type": "Organization", name: "TZOLKIN", url: "https://sites.tzolkin.cloud" },
  areaServed: "BR",
  offers: {
    "@type": "Offer",
    description: "A partir de R$ 7.900 + R$ 590 por mês, em 30 dias úteis. Serviços externos aparecem separados na proposta.",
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
