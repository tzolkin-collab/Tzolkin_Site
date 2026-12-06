import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { AccountRow, PlatformGroupHeader } from "@/components/ui/AccountRow";
import { Button } from "@/components/ui/Button";
import { ChatMessage } from "@/components/ui/ChatMessage";
import { CreativeTile } from "@/components/ui/CreativeTile";
import { Field } from "@/components/ui/Field";
import { Figure } from "@/components/ui/Figure";
import { PlatformKey } from "@/components/ui/PlatformKey";
import { Segmented } from "@/components/ui/Segmented";
import { StatusPill } from "@/components/ui/StatusPill";

export const metadata: Metadata = { title: "Design system" };

/* Example data only. Nothing on this page comes from a real client or a real API call. */
const brand = { name: "Casa Aurora", organization: "Example brand" };

const colorRoles = [
  { token: "--surface-0", role: "Canvas. Most of every screen.", hex: "#000000" },
  { token: "--surface-1", role: "Inputs, row hover.", hex: "#09090B" },
  { token: "--surface-2", role: "Selected nav, empty media, neutral pill.", hex: "#111114" },
  { token: "--surface-3", role: "Client chat bubble, pressed rows.", hex: "#18181C" },
  { token: "--ink", role: "Primary text and the only accent: the primary button is ink on black, inverted.", hex: "#FFFFFF" },
  { token: "--ink-muted", role: "Labels, secondary text.", hex: "#A1A1AA" },
  { token: "--ink-subtle", role: "Metadata, timestamps, sources.", hex: "#85858F" },
  { token: "--border / --border-strong", role: "1px structure / control outlines.", hex: "#1F1F23 · #3F3F46" },
  { token: "--positive", role: "A figure moved the way the client wants.", hex: "#63CF8F" },
  { token: "--negative", role: "A figure moved against the client. Failed sync.", hex: "#F07A74" },
  { token: "--caution", role: "Stale data, reconnect needed.", hex: "#E6B45A" },
] as const;

const typeScale = [
  { name: "Figure", spec: "Outfit 500 · 40–52px · tabular", sample: "48,920", className: "tz-figure" },
  { name: "Page title", spec: "Outfit 500 · 24–28px", sample: "Overview", className: "tz-page-title" },
  { name: "Section title", spec: "Outfit 500 · 20px", sample: "Connected accounts", className: "tz-section-title" },
  { name: "Body", spec: "Source Sans 3 · 16px", sample: "Your next three hooks are drafted from last week’s winners.", className: "text-base" },
  { name: "UI", spec: "Source Sans 3 · 15px", sample: "Reconnect Instagram to keep results current.", className: "text-[length:var(--text-ui)]" },
  { name: "Meta", spec: "Source Sans 3 · 13px · subtle", sample: "Meta Ads API · Dec 5, 14:32", className: "text-[length:var(--text-meta)] text-[var(--ink-subtle)]" },
] as const;

const orders = [
  { id: "ORD-1042", what: "UGC video ×3, 9:16", channel: "WhatsApp", status: <StatusPill tone="neutral">In production</StatusPill>, due: "Dec 9", amount: "$1,350.00" },
  { id: "ORD-1041", what: "Static ads ×10, 4:5 + 1:1", channel: "Chat", status: <StatusPill tone="caution">Invoice open</StatusPill>, due: "Dec 6", amount: "$900.00" },
  { id: "ORD-1037", what: "Product photos ×12", channel: "Email", status: <StatusPill tone="positive">Delivered</StatusPill>, due: "Nov 28", amount: "$720.00" },
  { id: "ORD-1033", what: "Short video ×2, 9:16", channel: "Instagram", status: <StatusPill tone="positive">Delivered</StatusPill>, due: "Nov 21", amount: "$600.00" },
];

export default function DesignSystemPage() {
  return (
    <AppShell
      brand={brand}
      unread={{ messages: 2 }}
      footer={<p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Design system · phase 0</p>}
    >
      <div className="mx-auto max-w-[var(--app-content)] px-5 pt-4 lg:px-10 lg:pt-10">
      <header className="flex flex-col gap-3 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="tz-page-title">Design system</h1>
          <StatusPill tone="caution">Example data</StatusPill>
        </div>
        <p className="max-w-[60ch] text-base text-[var(--ink-muted)]">
          Every component on this page is the one Tzolkin Studio ships. See Home for how they compose. Black canvas, white as the
          only accent, and the client’s creative as the only large color.
        </p>
      </header>

      {/* 01 — Composition: how an Overview reads */}
      <Spec index="01" title="Overview, composed" note="One dominant figure, three supporting ones on a ruled line, then the creatives that produced them.">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Segmented label="Period" options={["7 days", "30 days", "90 days"]} defaultValue="7 days" />
          <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Nov 28 – Dec 4 · America/New_York</p>
        </div>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-16">
          <Figure
            label="Ad spend across 3 accounts"
            value={4892.37}
            kind="currency"
            currency="USD"
            delta={{ ratio: 0.124, period: "vs Nov 21 – 27", goodWhen: "up" }}
            source={{ name: "Meta Ads API + Google Ads API", at: "Dec 5, 14:32" }}
          />
          <div className="grid grid-cols-[minmax(0,1fr)] content-start divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-4 sm:pr-4">
              <Figure size="sm" label="Cost per purchase" value={13.42} kind="currency" delta={{ ratio: -0.081, period: "vs prior", goodWhen: "down" }} />
            </div>
            <div className="py-4 sm:px-4">
              <Figure size="sm" label="Hook rate (3s)" value={0.3127} kind="percent" digits={1} delta={{ ratio: 0.034, period: "vs prior" }} />
            </div>
            <div className="py-4 sm:pl-4">
              <Figure size="sm" label="Organic views" value={182340} delta={{ ratio: 0, period: "vs prior" }} />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:gap-x-6">
          <CreativeTile priority src="/samples/hero-03.webp" title="Lot 14 — sunrise reveal" meta="UGC · 9:16 · 0:18" status={<StatusPill tone="inverse">Winner</StatusPill>} stats={[{ label: "CPP", value: "$11.08" }, { label: "Hook", value: "38.4%" }]} />
          <CreativeTile src="/samples/hero-05.webp" title="“Still debugging at 2am?”" meta="Short video · 9:16 · 0:22" stats={[{ label: "CPP", value: "$14.90" }, { label: "Hook", value: "29.7%" }]} />
          <CreativeTile src="/samples/hero-04.webp" title="Tower B, showroom pitch" meta="UGC · 9:16 · 0:26" stats={[{ label: "CPP", value: "$16.25" }, { label: "Hook", value: "27.5%" }]} />
          <CreativeTile src="/samples/hero-06.webp" title="Hands-only WhatsApp demo" meta="Short video · 9:16 · 0:31" status={<StatusPill tone="neutral">Testing</StatusPill>} stats={[{ label: "CPP", value: "$13.10" }, { label: "Hook", value: "31.2%" }]} />
        </div>
      </Spec>

      {/* 02 — Figures and their states */}
      <Spec index="02" title="Figures that don’t lie" note="Null is an em dash with the reason, never zero. Old data says so. Direction is a word, colored by whether it helps the client.">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <Figure size="sm" label="Reach" value={48920} delta={{ ratio: 0.052, period: "vs prior" }} source={{ name: "Instagram API", at: "14:30" }} />
          <Figure size="sm" label="Cost per click" value={0.87} kind="currency" delta={{ ratio: 0.11, period: "vs prior", goodWhen: "down" }} source={{ name: "Meta Ads API", at: "14:32" }} />
          <Figure size="sm" label="Saves" value={null} unavailableReason="Not provided for Stories" source={{ name: "Instagram API", at: "14:30" }} />
          <Figure size="sm" label="Conversions" value={212} delta={{ ratio: 0.02, period: "vs prior" }} source={{ name: "Google Ads API", at: "Dec 5, 06:10", stale: true }} />
        </div>
      </Spec>

      {/* 03 — Color roles */}
      <Spec index="03" title="Color roles" note="Grayscale carries the hierarchy. Color appears only to report state, and as an 8px key beside a platform name.">
        <dl className="tz-ruled border-y border-[var(--border)]">
          {colorRoles.map((c) => (
            <div key={c.token} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-1 py-3 sm:grid-cols-[1.5rem_14rem_minmax(0,1fr)_9rem]">
              <span aria-hidden="true" className="mt-0.5 size-4 rounded-[var(--radius-control)] border border-[var(--border-strong)]" style={{ background: `var(${c.token.split(" ")[0]})` }} />
              <dt className="tz-num text-[length:var(--text-dense)] text-[var(--ink)]">{c.token}</dt>
              <dd className="col-start-2 text-[length:var(--text-ui)] text-[var(--ink-muted)] sm:col-start-auto">{c.role}</dd>
              <dd className="tz-num col-start-2 text-[length:var(--text-dense)] text-[var(--ink-subtle)] sm:col-start-auto sm:text-right">{c.hex}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[length:var(--text-ui)] text-[var(--ink-muted)]">
          <PlatformKey platform="instagram" />
          <PlatformKey platform="threads" />
          <PlatformKey platform="meta_ads" />
          <PlatformKey platform="google_ads" />
          <PlatformKey platform="tiktok" />
        </div>
      </Spec>

      {/* 04 — Type */}
      <Spec index="04" title="Type" note="Outfit, medium, for figures, titles and buttons. Source Sans 3 for everything you read. No mono, no uppercase labels.">
        <div className="tz-ruled border-y border-[var(--border)]">
          {typeScale.map((t) => (
            <div key={t.name} className="grid grid-cols-[minmax(0,1fr)] gap-2 py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-baseline sm:gap-8">
              <div>
                <p className="text-[length:var(--text-ui)] text-[var(--ink)]">{t.name}</p>
                <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{t.spec}</p>
              </div>
              <p className={`min-w-0 ${t.className}`}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Spec>

      {/* 05 — Controls */}
      <Spec index="05" title="Controls" note="One primary action per view, always the white pill. 44px tall.">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Approve brief</Button>
          <Button variant="secondary">Request changes</Button>
          <Button variant="quiet">Download all</Button>
          <Button variant="danger">Disconnect</Button>
          <Button variant="primary" disabled>Pay invoice</Button>
        </div>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-2 lg:max-w-[46rem]">
          <Field id="ds-brand" label="Brand name" defaultValue="Casa Aurora" />
          <Field id="ds-handle" label="Instagram handle" placeholder="@yourbrand" hint="Business or creator account" />
          <Field id="ds-email" label="Billing email" defaultValue="billing@casa-aurora" error="Enter a full email address" />
        </div>
      </Spec>

      {/* 06 — Connected accounts */}
      <Spec index="06" title="Connected accounts" note="Settings → Connected accounts. Several accounts per platform, grouped by platform, each with its own status and last sync.">
        <div className="max-w-[46rem]">
          <PlatformGroupHeader platform="instagram" count={2} />
          <div className="tz-ruled border-y border-[var(--border)]">
            <AccountRow platform="instagram" name="Casa Aurora" handle="@casaaurora" status="connected" lastSync="Synced 14:30" />
            <AccountRow platform="instagram" name="Casa Aurora Outlet" handle="@casaaurora.outlet" status="expired" lastSync="Token expired Dec 3" />
          </div>
          <PlatformGroupHeader platform="meta_ads" count={1} />
          <div className="tz-ruled border-y border-[var(--border)]">
            <AccountRow platform="meta_ads" name="Casa Aurora — US" handle="act_ example" status="syncing" lastSync="Started 14:31" />
          </div>
          <PlatformGroupHeader platform="google_ads" count={1} />
          <div className="tz-ruled border-y border-[var(--border)]">
            <AccountRow platform="google_ads" name="Casa Aurora Search" handle="Customer ID example" status="error" lastSync="Failed 06:10" />
          </div>
          <PlatformGroupHeader platform="tiktok" count={0} comingSoon />
        </div>
      </Spec>

      {/* 07 — Orders */}
      <Spec index="07" title="Orders" note="A ruled table. Money in tabular figures, right-aligned. The channel the order came from stays visible.">
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-[length:var(--text-dense)] text-[var(--ink-subtle)]">
                <th scope="col" className="py-2 pr-4 font-normal">Order</th>
                <th scope="col" className="py-2 pr-4 font-normal">What</th>
                <th scope="col" className="py-2 pr-4 font-normal">From</th>
                <th scope="col" className="py-2 pr-4 font-normal">Status</th>
                <th scope="col" className="py-2 pr-4 font-normal">Due</th>
                <th scope="col" className="py-2 text-right font-normal">Amount</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="tz-row-hover border-b border-[var(--border)] text-[length:var(--text-ui)]">
                  <td className="tz-num py-3 pr-4 text-[var(--ink-muted)]">{o.id}</td>
                  <td className="py-3 pr-4 text-[var(--ink)]">{o.what}</td>
                  <td className="py-3 pr-4 text-[var(--ink-muted)]">{o.channel}</td>
                  <td className="py-3 pr-4">{o.status}</td>
                  <td className="tz-num py-3 pr-4 text-[var(--ink-muted)]">{o.due}</td>
                  <td className="tz-num py-3 text-right text-[var(--ink)]">{o.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Spec>

      {/* 08 — Messages */}
      <Spec index="08" title="Messages" note="Real-time thread with the team. AI is labelled, ruled, and stays a draft until someone sends or accepts it.">
        <div className="flex max-w-[44rem] flex-col gap-5">
          <ChatMessage author="system" name="" time="Dec 5, 09:12">Order ORD-1041 delivered to your library</ChatMessage>
          <ChatMessage author="client" name="Marina, Casa Aurora" time="09:40">
            The sunrise one is doing great. Can we get two more like it for the outlet account, but with the price on screen?
          </ChatMessage>
          <ChatMessage author="staff" name="Gustavo, Tzolkin" time="09:44">
            Yes. Same hook, price card at 0:03. I’ll send the brief in a minute.
          </ChatMessage>
          <ChatMessage author="ai" name="Draft brief · AI, not sent" time="09:44">
            <p className="font-medium">UGC ×2 · 9:16 · Casa Aurora Outlet</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--ink-muted)]">
              <li>Hook: sunrise reveal from “Lot 14”, first 2s unchanged.</li>
              <li>Price card on screen at 0:03, outlet price.</li>
              <li>Publish to @casaaurora.outlet after reconnecting the account.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" variant="primary">Create order</Button>
              <Button size="sm" variant="quiet">Edit draft</Button>
            </div>
          </ChatMessage>
          <form className="flex items-end gap-2 border-t border-[var(--border)] pt-4">
            <label htmlFor="ds-composer" className="sr-only">Message</label>
            <textarea id="ds-composer" rows={1} placeholder="Message the Tzolkin team" className="tz-input min-h-11 resize-none py-2" />
            <Button variant="primary" type="button">Send</Button>
          </form>
        </div>
      </Spec>

      {/* 09 — Space, radius, motion */}
      <Spec index="09" title="Space, radius, motion" note="8pt scale shared with the site. Two radii. Motion only reports a change of state, 120–180ms, and turns off with reduced motion.">
        <dl className="tz-ruled border-y border-[var(--border)] text-[length:var(--text-ui)]">
          {[
            ["Spacing", "4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96"],
            ["Radius", "Pill buttons and chips · 12px inputs · 14px creatives · 20px cards"],
            ["Elevation", "None. Cards are a lighter tone of black; sections are split by hairlines."],
            ["Motion", "120ms color/border, 180ms panels, ease-out (0.2, 0.8, 0.2, 1). No entrance animations, no loops."],
            ["Touch", "44px targets, 16px inputs, safe areas, hover only on hover-capable pointers."],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[minmax(0,1fr)] gap-1 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
              <dt className="text-[var(--ink)]">{k}</dt>
              <dd className="tz-num text-[var(--ink-muted)]">{v}</dd>
            </div>
          ))}
        </dl>
      </Spec>
      </div>
    </AppShell>
  );
}

function Spec({ index, title, note, children }: { index: string; title: string; note: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`spec-${index}`} className="border-b border-[var(--border)] py-12 lg:py-16">
      <div className="mb-8 grid grid-cols-[minmax(0,1fr)] gap-2 lg:grid-cols-[3rem_minmax(0,1fr)] lg:gap-0">
        <span className="tz-num text-[length:var(--text-dense)] text-[var(--ink-subtle)] lg:pt-1">{index}</span>
        <div>
          <h2 id={`spec-${index}`} className="tz-section-title">
            {title}
          </h2>
          <p className="mt-2 max-w-[62ch] text-[length:var(--text-ui)] text-[var(--ink-muted)]">{note}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
