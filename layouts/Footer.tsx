"use client";

import LogoMobileIcon from "@/public/logos/logo-footer-smiletoon-mobile.svg";
import LogoMobileDarkIcon from "@/public/logos/logo-footer-smiletoon-mobile-dark.svg";
import LogoIcon from "@/public/logos/logo-footer-smiletoon.svg";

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
      <div className="container max-w-6xl1 mx-auto px-5 pt-[60px] pb-[100px]">
        <div className="flex flex-col lg:flex-row items-center justify-between max-lg:gap-[30px]">
          <LogoIcon className={classNames(
            "hidden lg:block",
            isRestrictPage 
              ? isDarkMode ? "text-white" : "text-black"
              : "dark:text-white"
          )} />

          {isDarkMode ? (
            <LogoMobileDarkIcon className="block lg:hidden" />
          ) : (
            <LogoMobileIcon className="block lg:hidden" />
          )}

          <div className="flex flex-col md:flex-row items-center max-md:gap-[30px]">
            <FooterLink isRestrictPage={isRestrictPage} isDarkMode={isDarkMode} />
            {/* <SwitchLocale /> */}
          </div>
        </div>
        <div className={classNames(
          "text-sm leading-5 font-medium flex flex-col md:flex-row items-center justify-between pt-[30px] md:pt-5 mt-[30px] md:mt-5 gap-2.5 border-t",
          isRestrictPage 
            ? isDarkMode 
              ? "text-neutral-gray8/60 border-neutral-gray3/25" 
              : "text-secondary/60 border-neutral-gray3/25"
            : "text-secondary/60 dark:text-neutral-gray8/60 border-neutral-gray3/25"
        )}>
          <div>©2025 SMILETOON. All Rights Reserved.</div>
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
