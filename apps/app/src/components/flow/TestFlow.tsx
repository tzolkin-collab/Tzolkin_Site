"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { accounts, creatives, isAdAccount } from "@/lib/example-client";
import { AccountPicker, Choice, CreativePicker, Stepper } from "./controls";
import { Flow, FlowDone, FlowSection, SummaryList } from "./Flow";

const metrics = ["Cost per purchase", "Purchases", "Click-through rate"] as const;
const lengths = ["7 days", "14 days"] as const;
const usd = (v: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);
const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
const adAccounts = accounts.filter(isAdAccount);

/** Two to four creatives against each other, on the ad accounts chosen, with one metric deciding. */
export function TestFlow() {
  const [picked, setPicked] = useState<string[]>(["c2", "c3"]);
  const [targets, setTargets] = useState<string[]>(["ma-1"]);
  const [metric, setMetric] = useState<(typeof metrics)[number]>(metrics[0]);
  const [daily, setDaily] = useState(20);
  const [length, setLength] = useState<(typeof lengths)[number]>("7 days");
  const [done, setDone] = useState(false);

  const days = length === "7 days" ? 7 : 14;
  const ceiling = picked.length * targets.length * daily * days;
  const ready = picked.length >= 2 && targets.length >= 1;

  if (done) {
    return (
      <FlowDone
        title="Test created"
        body={`${picked.length} creatives on ${targets.length} ${targets.length === 1 ? "account" : "accounts"} for ${length}. You get the result on Home when it ends, decided by ${metric.toLowerCase()}.`}
        links={[{ href: "/home", label: "Go to Home", primary: true }, { href: "/library", label: "Back to library" }]}
      />
    );
  }

  const action = (
    <Button variant="primary" disabled={!ready} onClick={() => setDone(true)}>
      Start test
    </Button>
  );

  return (
    <Flow
      back={{ href: "/library", label: "Library" }}
      title="New A/B test"
      intro="Run creatives against each other with the same budget and audience, and let one number pick the winner."
      barLine={ready ? <>Up to <span className="tz-num tz-money text-[var(--ink)]">{usd(ceiling)}</span></> : "Pick at least two creatives"}
      action={action}
      summary={
        <>
          <SummaryList
            title="This test"
            rows={[
              { label: "Creatives", value: picked.length },
              { label: "Ad accounts", value: targets.length },
              { label: "Winner by", value: metric },
              { label: "Length", value: length },
              { label: "Spend, at most", value: <span className="tz-money">{usd(ceiling)}</span>, strong: true },
            ]}
          />
          <p className="mt-4 text-[length:var(--text-meta)] leading-5 text-[var(--ink-subtle)]">
            {picked.length} creatives × {targets.length} {targets.length === 1 ? "account" : "accounts"} × {usd(daily)} a day × {days} days. Charged by the ad platform to your ad account, not by Tzolkin.
          </p>
        </>
      }
    >
      <FlowSection step={1} title="Creatives" hint="Two to four. More than that and each one gets too little budget to compare.">
        <CreativePicker items={creatives} selected={picked} max={4} onToggle={(id) => setPicked((p) => toggle(p, id))} />
        {picked.length < 2 && <p className="mt-3 text-[length:var(--text-meta)] text-[var(--caution)]">Pick at least two.</p>}
      </FlowSection>

      <FlowSection step={2} title="Ad accounts" hint="Each account runs the full test on its own, so you can compare accounts too.">
        <AccountPicker accounts={adAccounts} selected={targets} onToggle={(id) => setTargets((t) => toggle(t, id))} />
      </FlowSection>

      <FlowSection step={3} title="What decides the winner?">
        <Choice label="Deciding metric" options={metrics} value={metric} onChange={setMetric} />
      </FlowSection>

      <FlowSection step={4} title="Budget and length" hint="Daily budget for each creative on each account.">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
          <Stepper label="Daily budget per creative" value={daily} min={5} max={500} onChange={setDaily} format={(v) => `$${v}`} />
          <Choice label="Length" options={lengths} value={length} onChange={setLength} />
        </div>
      </FlowSection>
    </Flow>
  );
}
