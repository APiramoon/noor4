import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "./i18n/config";
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const seg = pathname.split("/")[1] ?? "";
  if (isLocale(seg)) { const res = NextResponse.next(); res.cookies.set("NEXT_LOCALE", seg, { path: "/", maxAge: 31536000 }); return res; }
  const cookie = req.cookies.get("NEXT_LOCALE")?.value;
  const locale = cookie && isLocale(cookie) ? cookie : defaultLocale;
  const url = req.nextUrl.clone(); url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!api|_next/static|_next/image|favicon.ico|brand).*)"] };
