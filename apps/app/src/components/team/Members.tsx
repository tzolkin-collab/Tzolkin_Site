"use client";

import { useState } from "react";
import { Choice } from "@/components/flow/controls";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";

const roles = ["Admin", "Producer"] as const;
type Role = (typeof roles)[number];
interface Member {
  name: string;
  email: string;
  role: Role;
  state: "Active" | "Invited";
  seen: string;
}

/* EXAMPLE DATA. Addresses are placeholders. */
const initial: Member[] = [
  { name: "Gustavo", email: "gustavo@tzolkin.example", role: "Admin", state: "Active", seen: "Now" },
  { name: "Lucas", email: "lucas@tzolkin.example", role: "Admin", state: "Active", seen: "Today, 16:12" },
  { name: "Ana", email: "ana@tzolkin.example", role: "Producer", state: "Invited", seen: "Invited Dec 3" },
];
const can: Record<Role, string> = {
  Admin: "Everything, including invoices, prices and who is on the team.",
  Producer: "Inbox, orders and deliveries. No invoices, no prices, no team settings.",
};

/** Who is on the team. People are added by their Google e-mail and sign in with Google. */
export function Members() {
  const [members, setMembers] = useState(initial);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Producer");
  const address = email.trim().toLowerCase();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address);
  const dup = members.some((m) => m.email === address);

  return (
    <div className="mx-auto max-w-[1120px] lg:grid lg:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="min-w-0 px-5 pb-8 pt-2 lg:border-r lg:border-[var(--panel-border)] lg:min-h-[calc(100dvh-1.25rem)] lg:px-8 lg:pb-16 lg:pt-8">
        <h1 className="tz-page-title">Team</h1>
        <p className="tz-num mt-1 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
          {members.filter((m) => m.state === "Active").length} active · {members.filter((m) => m.state === "Invited").length} invited
        </p>

        <ul className="mt-7">
          {members.map((m) => (
            <li key={m.email} className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--panel-border)] py-4">
              <span className="grid size-10 flex-none place-items-center rounded-full bg-[var(--panel-raised)] font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{m.name[0].toUpperCase()}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{m.name}</span>
                <span className="block truncate text-[length:var(--text-meta)] text-[var(--ink-muted)]">
                  {m.email} · {m.seen}
                </span>
              </span>
              <span className="flex items-center gap-2 max-sm:w-full max-sm:pl-[3.25rem]">
                <StatusPill>{m.role}</StatusPill>
                {m.state === "Invited" && (
                  <>
                    <StatusPill tone="caution">Invite not accepted</StatusPill>
                    <Button variant="quiet" size="sm" onClick={() => setMembers((list) => list.filter((x) => x !== m))}>
                      Cancel
                    </Button>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <aside className="border-t border-[var(--panel-border)] px-5 py-7 lg:border-t-0 lg:px-8 lg:py-8">
        <h2 className="tz-panel-title">Invite someone</h2>
        <p className="mt-1 text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)]">Use the Google address they will sign in with.</p>
        <label className="mt-5 block">
          <span className="sr-only">Google e-mail</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="tz-input h-12" aria-invalid={dup ? true : undefined} />
        </label>
        {dup && <p className="mt-2 text-[length:var(--text-meta)] text-[var(--negative)]">This address is already on the team.</p>}
        <div className="mt-4">
          <Choice label="Role" options={roles} value={role} onChange={setRole} />
        </div>
        <p className="mt-3 text-[length:var(--text-meta)] leading-5 text-[var(--ink-subtle)]">{can[role]}</p>
        <Button
          variant="primary"
          className="mt-5 w-full"
          disabled={!valid || dup}
          onClick={() => {
            setMembers((list) => [...list, { name: address.split("@")[0], email: address, role, state: "Invited", seen: "Invited just now" }]);
            setEmail("");
          }}
        >
          Send invite
        </Button>
        <p className="mt-4 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Preview with example data: no e-mail is sent.</p>
      </aside>
    </div>
  );
}
