import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { hasLocale } from "next-intl";
import axios from "axios";
import { IResponseData } from "./services/type";
import { ISettingData } from "./services/setting/SettingService.type";
import { AuthService } from "./stores/auth/AuthService";
import { KEY_STORAGE } from "./constants/const";
import { SettingService } from "./services/setting/SettingService";
import { SettingGroup, STATUS } from "./constants/enum";

const i18nMiddleware = createMiddleware(routing);

export async function middleware(req: NextRequest) {
  // const url = req.nextUrl.clone();
  // const [, localeUrl, ...segments] = req.nextUrl.pathname.split("/");
  // const basePathname = segments.join("/");
  // if (!hasLocale(routing.locales, localeUrl)) {
  //   url.pathname = `/${routing.defaultLocale}/${basePathname}`;
  //   return Response.redirect(url);
  // }
  //check cookie token and get profile
  // const sessionToken = req.cookies.get(KEY_STORAGE.SESSION);
  // if (sessionToken) {
  //   try {
  //     // Construct a new Request with the cookie for the API call
  //     const apiRequest = new Request(
  //       `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
  //       {
  //         method: "GET",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${sessionToken.value}`,
  //         },
  //       }
  //     );
  //     const apiLanguageList = new Request(
  //       `${process.env.NEXT_PUBLIC_API_URL}/setting?group=${SettingGroup.LANGUAGE}&status=${STATUS.ACTIVE}`,
  //       {
  //         method: "GET",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );
  //     const apiResponse = await fetch(apiRequest);
  //     const apiData = await apiResponse.json();
  //     const apiResponseLangList = await fetch(apiLanguageList);
  //     const apiDatalangList = await apiResponseLangList.json();

  //     const supportedLangs = (apiDatalangList || []).data.map((i: any) =>
  //       i.key.toLowerCase()
  //     );
  //     const userLang = apiData?.data?.language?.toLowerCase();
  //     const currentLocale =
  //       req.cookies.get("NEXT_LOCALE")?.value || routing.defaultLocale;
  //     console.log(apiData.data.language);
  //     console.log(
  //       (apiDatalangList || []).data.map((i: any) => i.key.toLowerCase())
  //     );

  //     if (userLang && supportedLangs.includes(userLang)) {
  //       if (currentLocale !== userLang) {
  //         url.pathname = `/${userLang}${url.pathname}`;
  //         const res = NextResponse.redirect(url);

  //         // Lưu cookie NEXT_LOCALE để lần sau không phải redirect
  //         res.cookies.set("NEXT_LOCALE", userLang, { path: "/" });
  //         return res;
  //       }
  //     }
  //   } catch (error) {
  //     console.error("API call error in middleware:", error);
  //     // return NextResponse.redirect(new URL('/error', request.url)); // Handle API call errors
  //   }
  // }
  const res = i18nMiddleware(req);

  if (res && !res.ok) {
    // res not in the range 200-299 (usually a redirect)
    // no need to execute the auth middleware
    return res;
  }
  return await authMiddleware(req, res);
}

async function authMiddleware(req: NextRequest, res: NextResponse) {
  // const locale = req.cookies.get("NEXT_LOCALE")?.value || routing.defaultLocale;
  // const [, localeUrl, ...segments] = req.nextUrl.pathname.split("/");
  // const basePathname = `/${segments.join("/")}`;
  // Ensure that the incoming `locale` is valid
  // if (!hasLocale(routing.locales, locale)) {
  //   return new NextResponse(null, { status: 404 });
  // }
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
