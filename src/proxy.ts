import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE, LOCALES, matchLocale } from "@/i18n/config";

// Sends visitors without a language in the URL to their language:
// the one they picked before (cookie), otherwise their browser's language.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    ({ code }) => pathname === `/${code}` || pathname.startsWith(`/${code}/`),
  );
  if (hasLocale) return;

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = saved && isLocale(saved) ? saved : matchLocale(request.headers.get("accept-language"));

  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals and any file with an extension (images, favicon…)
  matcher: ["/((?!_next|api|apple-icon|.*\\..*).*)"],
};
