import { parseLead, TRACKS } from "@/lib/lead";

/**
 * Receives a lead from /start and forwards it as JSON to LEAD_WEBHOOK_URL
 * (any endpoint that accepts a POST: a Slack/Make/Zapier/n8n hook, or our own API later).
 * Without that variable nothing can be stored, so it answers 503 and the form falls back to e-mail.
 */
export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  // Honeypot: people never see this field. Pretend it worked so a bot learns nothing.
  if (typeof (data as { company_fax?: unknown })?.company_fax === "string" && (data as { company_fax: string }).company_fax !== "") {
    return Response.json({ ok: true });
  }
  const parsed = parseLead(data);
  if ("field" in parsed) return Response.json({ error: "invalid", field: parsed.field }, { status: 400 });

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (!hook) return Response.json({ error: "not_configured" }, { status: 503 });

  const l = parsed.lead;
  const payload = {
    ...l,
    trackLabel: TRACKS[l.track],
    receivedAt: new Date().toISOString(),
    referer: request.headers.get("referer") ?? "",
    // Slack-compatible hooks show this line; others can ignore it.
    text: `New ${TRACKS[l.track]} request [${l.region}]: ${l.brand} (${l.spend}/mo on ${l.platforms.join(", ")}) — ${l.email}`,
  };
  try {
    const res = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`hook answered ${res.status}`);
  } catch (e) {
    console.error("[lead] could not forward", e instanceof Error ? e.message : e);
    return Response.json({ error: "not_stored" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
