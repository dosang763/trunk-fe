import AppLink from "@/components/base/AppLink";
import UserLayout from "@/layouts";
import Logo404 from "@/public/logos/logo-404.svg";
import { AppProvider } from "@/stores/AppProvider";
import StoreProvider from "@/stores/StoreProvider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";

import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import "rsuite/Popover/styles/index.css";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";
// Removed AppButton to avoid passing non-serializable handlers from a Server Component

export default async function NotFound() {
  const messages = await getMessages();
  const t = await getTranslations("common");
  return (
    <NextIntlClientProvider messages={messages}>
      <StoreProvider>
        <AppProvider>
          <UserLayout className="flex">
            <div className="container max-w-6xl m-auto px-5 py-16 sm:py-24">
              <div className="w-[292px] md:w-[327px] m-auto flex flex-col items-center justify-center text-center">
                <img
                  src="/logos/logo-404.png"
                  alt="404"
                  className="h-[45px] md:h-[63px] w-[130px] md:w-[180px]"
                />
                <div className="text-[20px] md:text-[24px] font-bold mt-[30px] text-primary2 dark:text-white leading-[28px]">
                  {t("not-found.title")}
                </div>
                <p className="mt-[10px] text-sm md:text-base text-secondary/60 dark:text-neutral-gray8/60 max-w-2xl leading-[20px] md:leading-[21px]">
                  {t("not-found.message")}
                </p>
                <AppLink
                  to="/"
                  className="w-full text-[18px] md:max-w-[210px] h-[52px] inline-flex pb-1.5 items-center justify-center rounded-[5px] bg-primary text-white font-bold hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/50 mt-[50px] md:mt-[60px]"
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
  );
}
