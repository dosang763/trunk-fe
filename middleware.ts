import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { hasLocale } from "next-intl";

const i18nMiddleware = createMiddleware(routing);

export async function middleware(req: NextRequest) {
  const res = i18nMiddleware(req);

  if (res && !res.ok) {
    // res not in the range 200-299 (usually a redirect)
    // no need to execute the auth middleware
    return res;
  }
  return await authMiddleware(req, res);
}

async function authMiddleware(req: NextRequest, res: NextResponse) {
  const locale = req.cookies.get("NEXT_LOCALE")?.value || routing.defaultLocale;
  // Ensure that the incoming `locale` is valid
  if (!hasLocale(routing.locales, locale)) {
    return new NextResponse(null, { status: 404 });
  }
  return res;
}

export default i18nMiddleware;

export const config = {
  matcher: [
    "/",
    // "/(kr/en/vi)/:path*",
    "/((?!api|_next|static|images|icons|favicon.ico|manifest.json|logos|manifest.webmanifest|apple-icon.png|apple-touch-icon.png|.*\\..*).*)",
  ],
};
