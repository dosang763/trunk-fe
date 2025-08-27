import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
// import { hasLocale } from "next-intl";
import { SettingGroup, STATUS } from "./constants/enum";
import localesGlobal from "./locales.json";
import { setCookieToServer } from "./stores/actions";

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
  const [, localeUrl, ...segments] = req.nextUrl.pathname.split("/");
  const basePathname = segments.join("/");
  const apiLanguageList = new Request(
    `${process.env.NEXT_PUBLIC_API_URL}/setting?group=${SettingGroup.LANGUAGE}&status=${STATUS.ACTIVE}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const apiResponseLangList = await fetch(apiLanguageList);
  const apiDatalangList = await apiResponseLangList.json();
  const supportedLangs = (apiDatalangList || []).data.map((i: any) =>
    i.key.toLowerCase()
  );
  // if (
  //   localeUrl &&
  //   !localesGlobal.map((i) => i.code.toLowerCase()).includes(localeUrl)
  // ) {
  //   return new NextResponse(null, { status: 404 });
  // }
  if (
    localeUrl &&
    localesGlobal.map((i) => i.code.toLowerCase()).includes(localeUrl) &&
    !supportedLangs.includes(localeUrl)
  ) {
    return NextResponse.redirect(
      new URL(`/${routing.defaultLocale}/${basePathname}`, req.url)
    );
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
