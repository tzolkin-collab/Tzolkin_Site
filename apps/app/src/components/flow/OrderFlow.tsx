"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { clients, usd } from "@/lib/example-team";
import { Choice, Select, Stepper } from "./controls";
import { Flow, FlowDone, FlowSection, SummaryList } from "./Flow";

const kinds = ["UGC video", "Short video", "Static ads", "Product photos"] as const;
const formats = ["9:16", "4:5", "1:1", "16:9"] as const;
const dues = ["In 3 days", "In 7 days", "In 14 days"] as const;
const dueDate: Record<(typeof dues)[number], string> = { "In 3 days": "Dec 9", "In 7 days": "Dec 13", "In 14 days": "Dec 20" };
const NEXT = "ORD-1044";

/** The team opens an order for a client: what, how many, for how much, by when. */
export function OrderFlow({ initialClient }: { initialClient?: string }) {
  const [slug, setSlug] = useState(clients.some((c) => c.slug === initialClient) ? initialClient! : clients[0].slug);
  const client = clients.find((c) => c.slug === slug)!;
  const [kind, setKind] = useState<(typeof kinds)[number]>("UGC video");
  const [qty, setQty] = useState(2);
  const [format, setFormat] = useState<(typeof formats)[number]>("9:16");
  const [price, setPrice] = useState("");
  const [due, setDue] = useState<(typeof dues)[number]>("In 7 days");
  const [brief, setBrief] = useState("");
  const [done, setDone] = useState(false);

  const amount = Number(price.replace(",", "."));
  const priced = price.trim() !== "" && Number.isFinite(amount) && amount > 0;
  const what = `${kind} ×${qty}, ${format}`;

  if (done) {
    return (
      <FlowDone
        title={`${NEXT} created`}
        body={`${what} for ${client.name}, ${usd(amount)}, due ${dueDate[due]}. ${client.contact} sees it in Orders at the Brief step. No invoice exists until you create one.`}
        links={[
          { href: `/team/invoices/new?client=${client.slug}`, label: "Create invoice", primary: true },
          { href: "/team/orders", label: "All orders" },
        ]}
      />
    );
  }

  const action = (
    <Button variant="primary" disabled={!priced} onClick={() => setDone(true)}>
      Create order
    </Button>
  );

  return (
    <Flow
      back={{ href: "/team/orders", label: "Orders" }}
      title="New order"
      barLine={
        priced ? (
          <>
            <span className="tz-num tz-money text-[var(--ink)]">{usd(amount)}</span> · {client.name}
          </>
        ) : (
          "Set the price to create"
        )
      }
      action={action}
      summary={
        <>
          <SummaryList
            title={NEXT}
            rows={[
              { label: "Client", value: client.name },
              { label: "What", value: `${kind} ×${qty}` },
              { label: "Format", value: format },
              { label: "Due", value: dueDate[due] },
              { label: "Price", value: priced ? <span className="tz-money">{usd(amount)}</span> : "Not set", strong: priced },
            ]}
          />
          {priced && qty > 1 && <p className="tz-num mt-3 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{usd(amount / qty)} each</p>}
        </>
      }
    >
      <FlowSection step={1} title="Client">
        <Select label="Client" value={slug} onChange={setSlug} options={clients.map((c) => ({ value: c.slug, label: c.name }))} />
      </FlowSection>

      <FlowSection step={2} title="What is being made">
        <Choice label="Type of creative" options={kinds} value={kind} onChange={setKind} />
        <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-5">
          <Stepper label="Quantity" value={qty} max={40} onChange={setQty} />
          <Choice label="Format" options={formats} value={format} onChange={setFormat} />
        </div>
      </FlowSection>

      <FlowSection step={3} title="Price" hint="Total for the order, in US dollars. This is the amount the invoice will use.">
        <label className="relative block max-w-[14rem]">
          <span className="sr-only">Price in US dollars</span>
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-sans text-[1.125rem] text-[var(--ink-muted)]">$</span>
          <input
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9.,]/g, ""))}
            placeholder="0.00"
            className="tz-input tz-num h-12 pl-8 font-sans text-[1.125rem]"
            aria-invalid={price !== "" && !priced ? true : undefined}
          />
        </label>
      </FlowSection>

      <FlowSection step={4} title="Due date">
        <Choice label="Due date" options={dues} value={due} onChange={setDue} />
      </FlowSection>

      <FlowSection step={5} title="Brief" hint="Optional. What the client asked for, in their words if you have them.">
        <label className="block">
          <span className="sr-only">Brief</span>
          <textarea value={brief} onChange={(e) => setBrief(e.target.value)} rows={4} placeholder="Two more like the sunrise video, with the price on screen." className="tz-input h-auto resize-y py-3 leading-6" />
        </label>
      </FlowSection>
    </Flow>
  );
}
