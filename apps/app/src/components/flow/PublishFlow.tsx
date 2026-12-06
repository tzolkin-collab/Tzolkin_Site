"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { accounts, creatives, isAdAccount } from "@/lib/example-client";
import { AccountPicker, Choice, CreativePicker } from "./controls";
import { Flow, FlowDone, FlowSection, SummaryList } from "./Flow";

const whens = ["Now", "Tomorrow, 09:00"] as const;
const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

/** One creative (or several) to many accounts at once. Profiles get a post; ad accounts get a paused ad. */
export function PublishFlow() {
  const [picked, setPicked] = useState<string[]>(["c5"]);
  const [targets, setTargets] = useState<string[]>(["ig-2", "ma-1"]);
  const [caption, setCaption] = useState("");
  const [when, setWhen] = useState<(typeof whens)[number]>("Now");
  const [done, setDone] = useState(false);

  const posts = accounts.filter((a) => targets.includes(a.id) && !isAdAccount(a)).length;
  const ads = accounts.filter((a) => targets.includes(a.id) && isAdAccount(a)).length;
  const total = picked.length * targets.length;

  if (done) {
    return (
      <FlowDone
        title={when === "Now" ? "Publishing" : "Scheduled"}
        body={`${picked.length} ${picked.length === 1 ? "creative" : "creatives"} to ${targets.length} ${targets.length === 1 ? "account" : "accounts"}. Each account reports back on its own; a failure on one does not stop the others.`}
        links={[{ href: "/library", label: "Back to library", primary: true }, { href: "/home", label: "See results" }]}
      />
    );
  }

  const ready = total > 0;
  const action = (
    <Button variant="primary" disabled={!ready} onClick={() => setDone(true)}>
      {when === "Now" ? "Publish" : "Schedule"}
    </Button>
  );

  return (
    <Flow
      back={{ href: "/library", label: "Library" }}
      title="Publish"
      intro="Send creatives to several accounts in one go."
      barLine={ready ? <span className="text-[var(--ink)]">{picked.length} × {targets.length} accounts</span> : "Pick a creative and an account"}
      action={action}
      summary={
        <SummaryList
          title="What will happen"
          rows={[
            { label: "Creatives", value: picked.length },
            { label: "Posts on profiles", value: posts * picked.length },
            { label: "Ads created, paused", value: ads * picked.length },
            { label: "When", value: when },
          ]}
        />
      }
    >
      <FlowSection step={1} title="Creatives">
        <CreativePicker items={creatives} selected={picked} onToggle={(id) => setPicked((p) => toggle(p, id))} />
      </FlowSection>

      <FlowSection step={2} title="Accounts" hint="Profiles get a post. Ad accounts get a new ad, paused, so you choose when it starts spending.">
        <AccountPicker accounts={accounts} selected={targets} onToggle={(id) => setTargets((t) => toggle(t, id))} note={(a) => (isAdAccount(a) ? "new ad, paused" : "post")} />
      </FlowSection>

      <FlowSection step={3} title="Caption" hint="Used on profiles and as the ad text. Leave empty to post without one.">
        <label className="block">
          <span className="sr-only">Caption</span>
          <textarea value={caption} onChange={(e) => setCaption(e.target.value)} rows={3} maxLength={500} placeholder="Write a caption" className="tz-input h-auto resize-y py-3 leading-6" />
        </label>
        <p className="tz-num mt-2 text-right text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{caption.length} / 500</p>
      </FlowSection>

      <FlowSection step={4} title="When">
        <Choice label="When to publish" options={whens} value={when} onChange={setWhen} />
      </FlowSection>
    </Flow>
  );
}
