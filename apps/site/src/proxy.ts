import { NextResponse, type NextRequest } from "next/server";
import { countryFromUtm, localeOf } from "@/lib/country";

/**
 * A campaign link opens in the language of its country, whichever address the ad used, and keeps its UTMs.
 * Without a country in the UTMs nothing is redirected. The region menu links carry no UTMs, so a visitor can always switch.
 */
export function proxy(request: NextRequest) {
  const country = countryFromUtm(request.nextUrl.searchParams);
  if (!country) return NextResponse.next();
  const url = request.nextUrl.clone();
  const path = url.pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
  const target = localeOf(country) === "pt" ? `/pt${path === "/" ? "" : path}` : path;
  if (target === url.pathname) return NextResponse.next();
  url.pathname = target;
  return NextResponse.redirect(url, 307);
}

/** The pages that exist in both languages. /pt/cases and /pt/links are in Portuguese only. */
export const config = { matcher: ["/", "/start", "/plans", "/faq", "/services", "/pt", "/pt/start", "/pt/plans", "/pt/faq", "/pt/services"] };
