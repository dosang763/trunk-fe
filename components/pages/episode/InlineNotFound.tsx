"use client";

import AppLink from "@/components/base/AppLink";
import Logo404 from "@/public/logos/logo-404.svg";
import Logo404Mobile from "@/public/logos/logo-404-mobile.svg";
import { useTranslations } from "next-intl";
import UserLayout from "@/layouts";

interface InlineNotFoundProps {
  // English: when true, wrap content in UserLayout; default is false
  withLayout?: boolean;
}

const InlineNotFound = ({ withLayout = false }: InlineNotFoundProps) => {
  const t = useTranslations("common");
  const content = (
    <div className="bg-white dark:bg-primary2">
      <div className="container max-w-6xl m-auto px-5 py-[80px] md:py-[140px]">
        <div className="w-[292px] max-w-full md:w-[327px] m-auto flex flex-col items-center justify-center text-center">
          {/* Mobile logo */}
          <div className="md:hidden h-[45px] w-[130px]">
            <Logo404 className="hidden" />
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
    </div>
  );

  return withLayout ? <UserLayout>{content}</UserLayout> : content;
};

export default InlineNotFound;
