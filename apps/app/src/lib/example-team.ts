import type { Platform } from "@/components/ui/PlatformKey";

/* EXAMPLE DATA for the phase-0 team console. No real clients. */
export type OrderStatus = "Brief" | "In production" | "Review" | "Delivered";
export type InvoiceStatus = "Open" | "Overdue" | "Paid";

export interface ExampleClient {
  slug: string;
  name: string;
  contact: string;
  since: string;
  brands: number;
  platforms: { platform: Platform; ok: boolean }[];
  purchases28d: number | null;
  spend28d: number | null;
  attention?: string;
  lastMessage: { from: string; text: string; at: string; channel: string; unread?: boolean };
  orders: { id: string; what: string; status: OrderStatus; due: string; amount: number }[];
  invoices: { id: string; amount: number; status: InvoiceStatus; due: string }[];
}

export const clients: ExampleClient[] = [
  {
    slug: "casa-aurora", name: "Casa Aurora", contact: "Marina Duarte", since: "Aug 2026", brands: 2,
    platforms: [{ platform: "instagram", ok: false }, { platform: "meta_ads", ok: true }, { platform: "google_ads", ok: true }],
    purchases28d: 1816, spend28d: 16311.75, attention: "Instagram disconnected",
    lastMessage: { from: "Marina", text: "Can we get two more like the sunrise one, with the price on screen?", at: "09:40", channel: "Chat", unread: true },
    orders: [
      { id: "ORD-1042", what: "UGC video ×3, 9:16", status: "In production", due: "Dec 9", amount: 1350 },
      { id: "ORD-1041", what: "Static ads ×10", status: "Delivered", due: "Dec 5", amount: 900 },
      { id: "ORD-1037", what: "Product photos ×12", status: "Delivered", due: "Nov 28", amount: 720 },
    ],
    invoices: [{ id: "INV-0218", amount: 900, status: "Open", due: "Dec 6" }, { id: "INV-0211", amount: 720, status: "Paid", due: "Nov 29" }],
  },
  {
    slug: "norte-fit", name: "Norte Fit", contact: "Rafael Lima", since: "Sep 2026", brands: 1,
    platforms: [{ platform: "instagram", ok: true }, { platform: "threads", ok: true }, { platform: "meta_ads", ok: true }],
    purchases28d: 642, spend28d: 7120.4,
    lastMessage: { from: "Rafael", text: "Approved. Go ahead with the three hooks.", at: "Yesterday", channel: "WhatsApp" },
    orders: [{ id: "ORD-1040", what: "Short video ×6, 9:16", status: "Review", due: "Dec 7", amount: 1800 }],
    invoices: [{ id: "INV-0217", amount: 1800, status: "Open", due: "Dec 12" }],
  },
  {
    slug: "olive-table", name: "Olive Table", contact: "Bianca Rossi", since: "Oct 2026", brands: 1,
    platforms: [{ platform: "instagram", ok: true }, { platform: "meta_ads", ok: true }],
    purchases28d: 211, spend28d: 2890.1, attention: "Invoice 9 days overdue",
    lastMessage: { from: "Bianca", text: "Sorry for the delay, paying this week.", at: "Dec 2", channel: "Email" },
    orders: [{ id: "ORD-1036", what: "Product photos ×20", status: "Delivered", due: "Nov 24", amount: 1450 }],
    invoices: [{ id: "INV-0209", amount: 1450, status: "Overdue", due: "Nov 26" }],
  },
  {
    slug: "atlas-homes", name: "Atlas Homes", contact: "Diego Prado", since: "Oct 2026", brands: 3,
    platforms: [{ platform: "meta_ads", ok: true }, { platform: "google_ads", ok: true }],
    purchases28d: 97, spend28d: 11940.0,
    lastMessage: { from: "Diego", text: "Tower B launch moved to the 15th.", at: "Dec 3", channel: "Instagram" },
    orders: [
      { id: "ORD-1039", what: "UGC video ×4, 9:16", status: "In production", due: "Dec 11", amount: 1800 },
      { id: "ORD-1038", what: "Static ads ×8", status: "Brief", due: "Dec 13", amount: 720 },
    ],
    invoices: [{ id: "INV-0214", amount: 1800, status: "Paid", due: "Dec 1" }],
  },
  {
    slug: "luma-skin", name: "Luma Skin", contact: "Helena Sato", since: "Nov 2026", brands: 1,
    platforms: [{ platform: "instagram", ok: true }, { platform: "threads", ok: true }],
    purchases28d: null, spend28d: null,
    lastMessage: { from: "Helena", text: "Loved the samples. What do you need from us to start?", at: "Dec 4", channel: "Instagram", unread: true },
    orders: [{ id: "ORD-1043", what: "UGC video ×2, 9:16", status: "Brief", due: "Dec 14", amount: 900 }],
    invoices: [],
  },
  {
    slug: "pico-coffee", name: "Pico Coffee", contact: "Tomás Reis", since: "Nov 2026", brands: 1,
    platforms: [{ platform: "instagram", ok: true }, { platform: "meta_ads", ok: true }],
    purchases28d: 388, spend28d: 3310.55,
    lastMessage: { from: "Tomás", text: "Numbers look great this week.", at: "Dec 1", channel: "Chat" },
    orders: [{ id: "ORD-1035", what: "Short video ×3, 9:16", status: "Delivered", due: "Nov 22", amount: 900 }],
    invoices: [{ id: "INV-0207", amount: 900, status: "Paid", due: "Nov 24" }],
  },
];

export const usd = (v: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);
export const openOrders = (c: ExampleClient) => c.orders.filter((o) => o.status !== "Delivered").length;
export const openAmount = (c: ExampleClient) => c.invoices.filter((i) => i.status !== "Paid").reduce((a, b) => a + b.amount, 0);
