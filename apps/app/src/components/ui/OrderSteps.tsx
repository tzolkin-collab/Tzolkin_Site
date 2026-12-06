import type { OrderStatus } from "@/lib/example-team";

const steps: OrderStatus[] = ["Brief", "In production", "Review", "Delivered"];

/** Where an order is: four segments, filled up to the current step. The step name is always written out. */
/**
 * `labels`: "auto" names all four steps where there is room and one line on the phone;
 * "line" always uses the one line (narrow columns); "none" when the status is already written next to it.
 */
export function OrderSteps({ status, labels = "auto" }: { status: OrderStatus; labels?: "auto" | "line" | "none" }) {
  const at = steps.indexOf(status);
  return (
    <div>
      <div className="flex gap-1" role="img" aria-label={`Step ${at + 1} of ${steps.length}: ${status}`}>
        {steps.map((s, i) => (
          <span key={s} className={`h-1 flex-1 rounded-full ${i <= at ? "bg-[var(--ink)]" : "bg-[var(--surface-3)]"}`} />
        ))}
      </div>
      {labels === "auto" && (
      <ol className="mt-2 hidden grid-cols-4 gap-1 text-[length:var(--text-meta)] sm:grid" aria-hidden="true">
        {steps.map((s, i) => (
          <li key={s} className={i === at ? "text-[var(--ink)]" : "text-[var(--ink-subtle)]"}>
            {s}
          </li>
        ))}
      </ol>
      )}
      {labels !== "none" && (
      <p className={`mt-2 text-[length:var(--text-meta)] text-[var(--ink-muted)] ${labels === "auto" ? "sm:hidden" : ""}`}>
        {status} · step {at + 1} of {steps.length}
      </p>
      )}
    </div>
  );
}
