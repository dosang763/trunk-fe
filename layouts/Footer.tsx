"use client";

import LogoMobileIcon from "@/public/logos/logo-footer-smiletoon2.svg";
import LogoMobileDarkIcon from "@/public/logos/logo-footer-smiletoon2.svg";
import LogoIcon from "@/public/logos/logo-footer-smiletoon2.svg";

import classNames from "classnames";
import { DetailedHTMLProps, HTMLAttributes } from "react";
import FooterLink from "./FooterLink";
import SwitchLocale from "./SwitchLocale";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useTheme } from "@/hooks/useTheme";
import { usePathname } from "next/navigation";

export default function Footer(
  props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
) {
  const [isMobile] = useWindowResizeMobile(768);
  const { isDarkMode } = useTheme();
  const pathname = usePathname();
  const isRestrictPage = pathname.includes("/restrict");

  return (
    <footer
      {...props}
      className={classNames(
        "border-t",
        isRestrictPage
          ? isDarkMode
            ? "border-neutral-gray3/25 bg-primary2"
            : "border-neutral-gray3/25 bg-white"
          : "border-neutral-gray3/25 bg-white dark:bg-primary2",
        props.className,
        isRestrictPage && "hidden md:block"
      )}
    >
      <div className="container max-w-6xl1 mx-auto px-5 pt-[30px] pb-[30px] lg:pt-[60px] lg:pb-[100px]">
        <div className="flex flex-col lg:flex-row items-center justify-between max-lg:gap-[30px]">
          <LogoIcon
            className={classNames(
              "hidden lg:block",
              isRestrictPage
                ? isDarkMode
                  ? "text-white"
                  : "text-black"
                : "dark:text-white"
            )}
          />

          {isDarkMode ? (
            <LogoMobileDarkIcon className="block lg:hidden" />
          ) : (
            <LogoMobileIcon className="block lg:hidden" />
          )}

          <div className="flex flex-col md:flex-row items-center max-md:gap-[30px]">
            <FooterLink
              isRestrictPage={isRestrictPage}
              isDarkMode={isDarkMode}
            />
            {/* <SwitchLocale /> */}
          </div>
        </div>
        <div
          className={classNames(
            "flex justify-center lg:justify-start text-xs md:text-sm font-medium leading-[130%] text-[#757575] pt-0 lg:pt-5 mt-[30px] lg:mt-5 lg:border-t border-neutral-gray3/25",
            isRestrictPage
              ? isDarkMode
                ? "border-neutral-gray3/25"
                : "border-neutral-gray3/25"
              : "border-neutral-gray3/25"
          )}
        >
          <div className="flex flex-col gap-0 text-center lg:text-left">
            <p>©2025 SmileToon. Co., Ltd. All Rights Reserved.</p>
            <p>397 Seocho-daero, Seocho-gu, Seoul, Republic of Korea</p>
          </div>
          {/* <div className="flex flex-row items-center gap-3.5">
            <div className="bg-tertiary/20 rounded-[10px] w-9 h-9 flex items-center justify-center">
              <InstagramWhiteIcon />
            </div>
            <div className="bg-tertiary/20 rounded-[10px] w-9 h-9 flex items-center justify-center">
              <GoogleWhiteIcon />
            </div>
            <div className="bg-tertiary/20 rounded-[10px] w-9 h-9 flex items-center justify-center">
              <AppleWhiteIcon />
            </div>
            <div className="bg-tertiary/20 rounded-[10px] w-9 h-9 flex items-center justify-center">
              <XTwitterWhiteIcon />
            </div>
            <div className="bg-tertiary/20 rounded-[10px] w-9 h-9 flex items-center justify-center">
              <FacebookWhiteIcon />
            </div>
            <div className="bg-tertiary/20 rounded-[10px] w-9 h-9 flex items-center justify-center">
              <TelegramWhiteIcon />
            </div>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
