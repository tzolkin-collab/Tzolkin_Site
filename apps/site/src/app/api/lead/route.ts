import { getCloudflareContext } from "@opennextjs/cloudflare";
import { describeLead, parseLead } from "@/lib/lead";

/**
 * Receives a lead from /start and delivers it to LEAD_WEBHOOK_URL (any endpoint that accepts a JSON POST),
 * by e-mail to LEAD_EMAIL_TO, or both. The e-mail goes through the worker's own LEAD_MAIL binding (Cloudflare Email Routing),
 * or through Resend when RESEND_API_KEY and LEAD_EMAIL_FROM are set and the binding is not there.
 * With none set nothing can be stored, so it answers 503 and the form falls back to the visitor's e-mail app.
 */
interface Mailer {
  send(message: { from: string; to: string; replyTo?: string; subject: string; text: string }): Promise<unknown>;
}

/** The mail binding only exists inside the Cloudflare worker. */
function mailer(): Mailer | undefined {
  try {
    return (getCloudflareContext().env as { LEAD_MAIL?: Mailer }).LEAD_MAIL;
  } catch {
    return undefined;
  }
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
}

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

  const l = parsed.lead;
  const payload = {
    ...l,
    receivedAt: new Date().toISOString(),
    referer: request.headers.get("referer") ?? "",
    // Slack-compatible hooks show this text; others can ignore it.
    text: ["New request", ...describeLead(l), ...(l.note ? [`Note: ${l.note}`] : [])].join("\n"),
  };
  const sends: Promise<void>[] = [];
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) sends.push(post(hook, payload));
  const { RESEND_API_KEY: key, LEAD_EMAIL_TO: to, LEAD_EMAIL_FROM: from } = process.env;
  const mail = mailer();
  if (mail && to) sends.push(mail.send({ from: from ?? "site@tzolkin.cloud", to, replyTo: l.email, subject: `Pedido novo: ${l.brand}`, text: payload.text }).then(() => undefined));
  else if (key && to && from) sends.push(post("https://api.resend.com/emails", { from, to, reply_to: l.email, subject: `Pedido novo: ${l.brand}`, text: payload.text }, { authorization: `Bearer ${key}` }));
  if (sends.length === 0) return Response.json({ error: "not_configured" }, { status: 503 });

  // One delivery is enough for the request to be safe. The other failing is only logged.
  const results = await Promise.allSettled(sends);
  for (const r of results) if (r.status === "rejected") console.error("[lead] could not deliver", r.reason instanceof Error ? r.reason.message : "unknown");
  if (results.every((r) => r.status === "rejected")) return Response.json({ error: "not_stored" }, { status: 502 });
  return Response.json({ ok: true });
}
