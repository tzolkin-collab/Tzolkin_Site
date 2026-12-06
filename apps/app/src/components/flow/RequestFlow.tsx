"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Choice, Stepper } from "./controls";
import { Flow, FlowDone, FlowSection, SummaryList } from "./Flow";

const kinds = ["UGC video", "Short video", "Static ads", "Product photos"] as const;
const formats = ["9:16", "4:5", "1:1", "16:9"] as const;
const speeds = ["Standard, 7 days", "Rush, 3 days"] as const;

/** A client asks for new creatives. The price is never guessed here: the team confirms it in the chat. */
export function RequestFlow() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("UGC video");
  const [qty, setQty] = useState(2);
  const [format, setFormat] = useState<(typeof formats)[number]>("9:16");
  const [speed, setSpeed] = useState<(typeof speeds)[number]>(speeds[0]);
  const [brief, setBrief] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <FlowDone
        title="Request sent"
        body={`${kind} ×${qty}, ${format}. The team answers in the chat with the price and the delivery date. Nothing is produced or charged before you approve it.`}
        links={[{ href: "/chat", label: "Open chat", primary: true }, { href: "/orders", label: "Back to orders" }]}
      />
    );
  }

  const ready = brief.trim().length >= 10;
  const action = (
    <Button variant="primary" disabled={!ready} onClick={() => setSent(true)}>
      Send request
    </Button>
  );

  return (
    <Flow
      back={{ href: "/orders", label: "Orders" }}
      title="New request"
      intro="Tell us what you need. The team replies in the chat with a price and a date; production starts only after you approve."
      barLine={ready ? <span className="text-[var(--ink)]">{kind} ×{qty}, {format}</span> : "Write the brief to send"}
      action={action}
      summary={
        <>
          <SummaryList
            title="Your request"
            rows={[
              { label: "What", value: `${kind} ×${qty}` },
              { label: "Format", value: format },
              { label: "Speed", value: speed },
              { label: "Price", value: "Confirmed in the chat" },
            ]}
          />
          {!ready && <p className="mt-4 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Write at least a sentence in the brief to send.</p>}
        </>
      }
    >
      <FlowSection step={1} title="What do you need?">
        <Choice label="Type of creative" options={kinds} value={kind} onChange={setKind} />
      </FlowSection>

      <FlowSection step={2} title="How many, and in which format?">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
          <Stepper label="Quantity" value={qty} max={40} onChange={setQty} />
          <Choice label="Format" options={formats} value={format} onChange={setFormat} />
        </div>
      </FlowSection>

      <FlowSection step={3} title="Brief" hint="The product, the offer, who it is for, and anything that must appear on screen.">
        <label className="block">
          <span className="sr-only">Brief</span>
          <textarea
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            rows={5}
            placeholder="Two more like the sunrise video, with the price on screen."
            className="tz-input h-auto resize-y py-3 leading-6"
          />
        </label>
        <button type="button" className="tz-focusable mt-3 flex w-full items-center gap-3 rounded-[var(--radius-field)] border border-dashed border-[var(--ink-faint)] px-4 py-4 text-left">
          <Icon name="clip" size={20} className="flex-none text-[var(--ink-muted)]" />
          <span>
            <span className="block font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">Add references</span>
            <span className="block text-[length:var(--text-meta)] text-[var(--ink-muted)]">Photos, videos, a link to an ad you like</span>
          </span>
        </button>
      </FlowSection>

      <FlowSection step={4} title="When do you need it?">
        <Choice label="Speed" options={speeds} value={speed} onChange={setSpeed} />
      </FlowSection>
    </Flow>
  );
}
