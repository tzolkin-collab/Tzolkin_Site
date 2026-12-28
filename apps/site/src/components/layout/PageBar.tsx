import Link from "next/link";
import { ServicesMenu } from "@/components/layout/ServicesMenu";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TzolkinLogo, TzolkinName } from "@/components/ui/TzolkinLogo";
import { base, homeCopy, type Locale } from "@/i18n/home";

/** The header of the services, plans and questions pages. `path` is the page without the region prefix. */
export function PageBar({ locale, path, startHref }: { locale: Locale; path: "/services" | "/plans" | "/faq"; startHref: string }) {
  const t = homeCopy[locale];
  return (
    <header className="cs-bar">
      <Link href={base[locale] || "/"} className="tz-wordmark tz-focus-ring cs-brand" aria-label="TZOLKIN">
        <TzolkinLogo className="h-4 w-auto shrink-0" />
        <span><TzolkinName /></span>
      </Link>
      <nav aria-label={t.nav.primary} className="cs-nav">
        <ServicesMenu locale={locale} />
        {locale === "pt" && <Link href="/pt/cases" className="tz-focus-ring">Cases</Link>}
        {path !== "/plans" && <Link href={`${base[locale]}/plans`} className="tz-focus-ring">{t.nav.plans}</Link>}
        {path !== "/faq" && <Link href={`${base[locale]}/faq`} className="tz-focus-ring">{t.nav.faq}</Link>}
        <ThemeToggle locale={locale} />
        <RegionMenu locale={locale} path={path} />
        <Link href={startHref} className="cs-btn cs-btn-sm" data-cta={`${path.slice(1)}-nav`}>{t.nav.cta}</Link>
      </nav>
    </header>
  );
}
