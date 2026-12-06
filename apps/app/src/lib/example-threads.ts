import type { Author } from "@/components/ui/ChatMessage";

/* EXAMPLE DATA for phase 0. No real clients, no real conversations. */
export type Channel = "Chat" | "WhatsApp" | "Email" | "Instagram";

export interface ThreadMessage {
  author: Author;
  name: string;
  time: string;
  text: string;
  /** Starts a new day in the thread. */
  day?: string;
}

export interface Thread {
  slug: string;
  channel: Channel;
  /** Handle or address the client writes from on this channel. */
  from: string;
  messages: ThreadMessage[];
  /**
   * What the assistant did. `draft`: wrote a reply nobody has sent (outside channels).
   * `confirm`: already answered in the app chat and is waiting for a person to confirm a price.
   */
  assistant?: { kind: "draft" | "confirm"; text: string };
}

/** Most recent first. */
export const threads: Thread[] = [
  {
    slug: "casa-aurora", channel: "Chat", from: "Marina Duarte",
    messages: [
      { day: "Friday, Dec 4", author: "system", name: "", time: "16:10", text: "Order ORD-1041 delivered: 10 static ads" },
      { author: "staff", name: "Lucas", time: "16:12", text: "The ten statics are in your library. The sunrise video is already running on both Meta accounts." },
      { day: "Today", author: "client", name: "Marina", time: "09:31", text: "Saw the numbers this morning. The sunrise video is carrying everything." },
      { author: "client", name: "Marina", time: "09:40", text: "Can we get two more like the sunrise one, with the price on screen?" },
      { author: "ai", name: "Tzolkin assistant", time: "09:41", text: "Two more 9:16 videos in the sunrise style, price on screen: $900.00, ready by Dec 12. Lucas confirms the quote before anything is ordered." },
    ],
    assistant: { kind: "confirm", text: "The assistant quoted $900.00 for two videos, due Dec 12. Marina is waiting for your confirmation." },
  },
  {
    slug: "norte-fit", channel: "WhatsApp", from: "+1 (305) 555-0142",
    messages: [
      { day: "Yesterday", author: "staff", name: "Lucas", time: "14:02", text: "Three hooks for the January push are ready for review. They are in your library." },
      { author: "client", name: "Rafael", time: "17:48", text: "Approved. Go ahead with the three hooks." },
    ],
  },
  {
    slug: "luma-skin", channel: "Instagram", from: "@lumaskin",
    messages: [
      { day: "Friday, Dec 4", author: "staff", name: "Gustavo", time: "11:20", text: "Sent you three sample videos from brands close to yours." },
      { author: "client", name: "Helena", time: "15:06", text: "Loved the samples. What do you need from us to start?" },
    ],
    assistant: {
      kind: "draft",
      text: "Great to hear, Helena. To start we need three things: the products (or photos of them), your logo and brand colors, and access to the ad account. I can open the order for the two videos today.",
    },
  },
  {
    slug: "atlas-homes", channel: "Instagram", from: "@atlashomes",
    messages: [
      { day: "Thursday, Dec 3", author: "client", name: "Diego", time: "10:15", text: "Tower B launch moved to the 15th." },
      { author: "staff", name: "Lucas", time: "10:32", text: "Noted. The four videos still land on the 11th, so you have them four days early." },
    ],
  },
  {
    slug: "olive-table", channel: "Email", from: "bianca@olivetable.example",
    messages: [
      { day: "Wednesday, Dec 2", author: "system", name: "", time: "09:00", text: "Reminder sent: INV-0209, $1,450.00, due Nov 26" },
      { author: "client", name: "Bianca", time: "13:27", text: "Sorry for the delay, paying this week." },
    ],
  },
  {
    slug: "pico-coffee", channel: "Chat", from: "Tomás Reis",
    messages: [
      { day: "Tuesday, Dec 1", author: "staff", name: "Gustavo", time: "09:05", text: "Weekly numbers are on your Home. Cost per purchase is down to $8.53." },
      { author: "client", name: "Tomás", time: "09:44", text: "Numbers look great this week." },
    ],
  },
];

export const threadOf = (slug: string) => threads.find((t) => t.slug === slug);
