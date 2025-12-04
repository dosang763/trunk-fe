import AppLink from "@/components/base/AppLink";
import UserLayout from "@/layouts";
import Logo404 from "@/public/logos/logo-404.svg";
import Logo404Mobile from "@/public/logos/logo-404-mobile.svg";
import { AppProvider } from "@/stores/AppProvider";
import StoreProvider from "@/stores/StoreProvider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";

import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import "rsuite/Popover/styles/index.css";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";

const Metropolitano = localFont({
  src: [
    {
      path: "../public/font/Metropolitano/Metropolitano-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/font/Metropolitano/Metropolitano-Black.woff2",
      weight: "900",
      style: "normal",
    },

    {
      path: "../public/font/Metropolitano/Metropolitano-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["sans-serif"],
  variable: "--font-metropolitano",
});
// Removed AppButton to avoid passing non-serializable handlers from a Server Component
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
});

export default async function NotFound() {
  const messages = await getMessages();
  const t = await getTranslations("common");
  return (
    <body
      className={`${montserrat.className} ${Metropolitano.variable}  bg-white dark:bg-primary2`}
    >
      <NextIntlClientProvider messages={messages}>
        <StoreProvider>
          <AppProvider>
            <UserLayout
              className={`flex min-h-[calc(100vh-323px)] lg:min-h-[calc(100vh-350px)]`}
            >
              <div className="container max-w-6xl m-auto px-5 py-[119.5px] md:py-[207.5px]">
                <div className="w-[292px] max-w-full md:w-[327px] m-auto flex flex-col items-center justify-center text-center">
                  {/* Mobile logo */}
                  <div className="md:hidden h-[45px] w-[130px]">
                    <Logo404Mobile
                      className="w-full h-full"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </div>
                  {/* Desktop logo */}
                  <div className="hidden md:block h-[63px] w-[180px]">
                    <Logo404
                      className="w-full h-full"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </div>
                  <div className="text-[20px] md:text-[24px] font-bold mt-[30px] text-primary2 dark:text-white leading-[28px]">
                    {t("not-found.title")}
                  </div>
                  <p className="mt-[5px] md:mt-[10px] text-sm md:text-base text-secondary/60 dark:text-neutral-gray8/60 max-w-2xl leading-[20px] md:leading-[21px]">
                    {t("not-found.message")}
                  </p>
                  <AppLink
                    to="/"
                    className="w-full text-[18px] md:max-w-[210px] h-[52px] inline-flex leading-[24px] items-center justify-center rounded-[5px] bg-primary text-white font-semibold hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/50 mt-[50px] md:mt-[60px]"
                    aria-label={t("not-found.go-home")}
                  >
                    {t("not-found.go-home")}
                  </AppLink>
                </div>
              </div>
            </UserLayout>
          </AppProvider>
        </StoreProvider>
      </NextIntlClientProvider>
    </body>
  );
}
