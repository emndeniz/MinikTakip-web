import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE = "lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Language choice for the landing page (Turkish at `/`, English at `/en`).
 *
 * - `/?lang=tr|en` is what the language switch links to: it remembers the choice in a cookie
 *   and sends the visitor to the right page.
 * - Otherwise a saved choice wins; with none, a browser whose first language is not Turkish
 *   is sent to `/en`. No `Accept-Language` header (crawlers) means Turkish, the default.
 */
export function proxy(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const asked = searchParams.get("lang");

  if (asked === "tr" || asked === "en") {
    const target = new URL(asked === "en" ? "/en" : "/", request.url);
    const response = NextResponse.redirect(target);
    response.cookies.set(COOKIE, asked, { maxAge: ONE_YEAR, path: "/", sameSite: "lax" });
    return response;
  }

  const saved = request.cookies.get(COOKIE)?.value;
  if (saved === "en") return NextResponse.redirect(new URL("/en", request.url));
  if (saved === "tr") return NextResponse.next();

  const first = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase();
  if (first && !first.startsWith("tr")) {
    return NextResponse.redirect(new URL("/en", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
