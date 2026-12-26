import type { Feature } from "@/lib/plans";

/**
 * Every address people can reach us at. Change it here only.
 * An empty value hides its link everywhere, so nothing on the site points to a dead address.
 */
export const EMAIL_CONTACT = "contato@tzolkin.cloud";

/** The site that explains and sells AI, CRM, apps and infrastructure. In Portuguese only. */
export const TECH_URL = "https://sites.tzolkin.cloud";

/** The plan items our software factory builds, and the page of its site that explains each one (Gustavo, 26 Dec 2026). */
export const FACTORY_ITEMS: Partial<Record<Feature, string>> = {
  automation: TECH_URL,
  site: `${TECH_URL}/servicos/sites-institucionais`,
};

/** Digits only, with country and area code (5531999999999). Empty: no WhatsApp button. */
export const WHATSAPP = "";

export const SOCIAL: { id: string; name: string; url: string }[] = [
  { id: "instagram", name: "Instagram", url: "" },
  { id: "youtube", name: "YouTube", url: "" },
  { id: "tiktok", name: "TikTok", url: "" },
  { id: "linkedin", name: "LinkedIn", url: "" },
].filter((s) => s.url !== "");

export const whatsappLink = (text: string) => (WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}` : null);
