"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { clients } from "@/lib/example-team";
import { Select } from "./controls";
import { Flow, FlowDone, FlowSection, SummaryList } from "./Flow";

const size = (bytes: number) => (bytes >= 1_048_576 ? `${(bytes / 1_048_576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/** The team sends finished files to a client's library, against one order. */
export function DeliveryFlow({ initialClient }: { initialClient?: string }) {
  const [slug, setSlug] = useState(clients.some((c) => c.slug === initialClient) ? initialClient! : clients[0].slug);
  const client = clients.find((c) => c.slug === slug)!;
  const open = client.orders.filter((o) => o.status !== "Delivered");
  const [orderId, setOrderId] = useState(open[0]?.id ?? "");
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [close, setClose] = useState(true);
  const [done, setDone] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const order = open.find((o) => o.id === orderId);
  const total = files.reduce((a, f) => a + f.size, 0);
  const ready = Boolean(order) && files.length > 0;
  const count = `${files.length} ${files.length === 1 ? "file" : "files"}`;

  if (done && order) {
    return (
      <FlowDone
        title="Delivery sent"
        body={`${count} for ${order.id} are in ${client.name}'s library. ${close ? "The order moved to Delivered." : "The order stays open for more files."}`}
        links={[
          { href: "/team/deliveries", label: "All deliveries", primary: true },
          { href: `/team/clients/${client.slug}`, label: `Open ${client.name}` },
        ]}
      />
    );
  }

  const action = (
    <Button variant="primary" disabled={!ready} onClick={() => setDone(true)}>
      Send delivery
    </Button>
  );

  return (
    <Flow
      back={{ href: "/team/deliveries", label: "Deliveries" }}
      title="Upload delivery"
      barLine={
        ready ? (
          <span className="text-[var(--ink)]">
            {count} · {client.name}
          </span>
        ) : open.length === 0 ? (
          "No open order"
        ) : (
          "Add files to send"
        )
      }
      action={action}
      summary={
        <SummaryList
          title="This delivery"
          rows={[
            { label: "Client", value: client.name },
            { label: "Order", value: order ? `${order.id} · ${order.what}` : "None open" },
            { label: "Files", value: files.length ? `${files.length} · ${size(total)}` : "None yet" },
            { label: "After sending", value: close ? "Order is Delivered" : "Order stays open" },
          ]}
        />
      }
    >
      <FlowSection step={1} title="Client and order">
        <Select
          label="Client"
          value={slug}
          onChange={(v) => {
            setSlug(v);
            setOrderId(clients.find((c) => c.slug === v)!.orders.find((o) => o.status !== "Delivered")?.id ?? "");
          }}
          options={clients.map((c) => ({ value: c.slug, label: c.name }))}
        />
        {open.length === 0 ? (
          <p className="mt-4 text-[length:var(--text-ui)] text-[var(--ink-muted)]">{client.name} has no open order. Create the order first, then deliver against it.</p>
        ) : (
          <ul className="mt-3" role="radiogroup" aria-label="Order">
            {open.map((o) => (
              <li key={o.id} className="border-t border-[var(--panel-border)] first:border-t-0">
                <button
                  type="button"
                  role="radio"
                  aria-checked={o.id === orderId}
                  onClick={() => setOrderId(o.id)}
                  className="tz-focusable tz-row-hover -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-3 rounded-[12px] px-3 py-3.5 text-left"
                >
                  <span className={`grid size-6 flex-none place-items-center rounded-full border ${o.id === orderId ? "border-[var(--ink)]" : "border-[var(--ink-faint)]"}`} aria-hidden="true">
                    {o.id === orderId && <span className="size-3 rounded-full bg-[var(--ink)]" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{o.what}</span>
                    <span className="tz-num block text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                      {o.id} · {o.status} · due {o.due}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </FlowSection>

      <FlowSection step={2} title="Files" hint="Videos and images. They go to the client's library exactly as uploaded.">
        <input
          ref={input}
          type="file"
          multiple
          accept="image/*,video/*"
          className="sr-only"
          aria-label="Choose files"
          onChange={(e) => {
            const picked = Array.from(e.target.files ?? []);
            setFiles((f) => [...f, ...picked.filter((p) => !f.some((x) => x.name === p.name && x.size === p.size))]);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="tz-focusable flex w-full items-center gap-3 rounded-[var(--radius-field)] border border-dashed border-[var(--ink-faint)] px-4 py-5 text-left"
        >
          <Icon name="publish" size={20} className="flex-none text-[var(--ink-muted)]" />
          <span>
            <span className="block font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{files.length ? "Add more files" : "Choose files"}</span>
            <span className="block text-[length:var(--text-meta)] text-[var(--ink-muted)]">MP4, MOV, JPG, PNG or WebP</span>
          </span>
        </button>
        {files.length > 0 && (
          <ul className="mt-2">
            {files.map((f) => (
              <li key={f.name + f.size} className="flex items-center gap-3 border-t border-[var(--panel-border)] py-3 first:border-t-0">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[length:var(--text-ui)] text-[var(--ink)]">{f.name}</span>
                  <span className="tz-num block text-[length:var(--text-meta)] text-[var(--ink-muted)]">{size(f.size)}</span>
                </span>
                <Button variant="quiet" size="sm" onClick={() => setFiles((list) => list.filter((x) => x !== f))}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
      </FlowSection>

      <FlowSection step={3} title="Message to the client" hint="Optional. Sent in the chat together with the delivery.">
        <label className="block">
          <span className="sr-only">Message to the client</span>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="The three videos are in your library." className="tz-input h-auto resize-y py-3 leading-6" />
        </label>
      </FlowSection>

      <FlowSection step={4} title="After sending">
        <button type="button" role="switch" aria-checked={close} onClick={() => setClose((c) => !c)} className="tz-focusable flex w-full items-center gap-4 rounded-[12px] text-left">
          <span className={`flex h-7 w-12 flex-none items-center rounded-full p-0.5 transition-colors duration-[var(--dur-fast)] ${close ? "bg-[var(--ink)]" : "bg-[var(--surface-3)]"}`} aria-hidden="true">
            <span className={`size-6 rounded-full transition-transform duration-[var(--dur-fast)] ${close ? "translate-x-5 bg-[var(--surface-0)]" : "bg-[var(--ink-muted)]"}`} />
          </span>
          <span>
            <span className="block font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">Mark the order as Delivered</span>
            <span className="block text-[length:var(--text-meta)] text-[var(--ink-muted)]">Turn off if more files for this order are still coming.</span>
          </span>
        </button>
      </FlowSection>
    </Flow>
  );
}
