import Link from "next/link";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { LeadForm } from "@/components/lead/LeadForm";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { base, type Locale } from "@/i18n/home";
import { startCopy } from "@/i18n/start";
import { FLOW, SEGMENTS, type Segment } from "@/lib/lead";
import { PLAN_CHOICES, type PlanChoice } from "@/lib/plans";

/** The request page, the same in both languages: a quiet header and one question at a time. */
export function StartView({ locale, segment, plan, need }: { locale: Locale; segment?: string; plan?: string; need?: string }) {
  const t = startCopy[locale];
  const initialSegment = SEGMENTS.includes(segment as Segment) ? (segment as Segment) : null;
  // A plan chosen in the table on the home page arrives already picked.
  const initialPlan = PLAN_CHOICES.includes(plan as PlanChoice) ? (plan as PlanChoice) : null;

  // A system chosen on the cases page arrives already marked.
  const initialNeed = initialSegment === "system" && (FLOW.system[0].options as readonly string[]).includes(need ?? "") ? need : undefined;

  return (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-5 lg:px-10">
        <Link href={base[locale] || "/"} className="tz-wordmark tz-focus-ring inline-flex items-center gap-2.5 text-sm text-[var(--ink)]">
          <TzolkinLogo className="h-4 w-auto shrink-0" />
          <span>TZOLKIN</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href={base[locale] || "/"} className="tz-step-quiet tz-focus-ring max-sm:hidden">
            {t.back}
          </Link>
          <RegionMenu locale={locale} path="/start" />
        </div>
      </header>

      <main className="tz-start-main mx-auto w-full max-w-[1200px] flex-1 px-5 lg:px-10">
        <LeadForm initialSegment={initialSegment} initialPlan={initialPlan} initialNeed={initialNeed} locale={locale} />
      </main>
    </div>
  );
}
