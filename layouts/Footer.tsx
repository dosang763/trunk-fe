import LogoIcon from "@/public/icons/Logo-trunk-footer.svg";
import ChevronRight1 from "@/public/icons/chevron-right1.svg";
import InstagramWhiteIcon from "@/public/icons/Instagram.svg";
import GoogleWhiteIcon from "@/public/icons/google-white.svg";
import AppleWhiteIcon from "@/public/icons/apple-white.svg";
import XTwitterWhiteIcon from "@/public/icons/x-twitter-white.svg";
import FacebookWhiteIcon from "@/public/icons/facebook-white.svg";
import TelegramWhiteIcon from "@/public/icons/telegram-white.svg";

import { DetailedHTMLProps, HTMLAttributes } from "react";
import classNames from "classnames";
import React from "react";
import { FOOTER_LINKS } from "@/constants/links";

export default function Footer(
  props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
) {
  return (
    <footer
      {...props}
      className={classNames(
        "border-t border-neutral-gray3/25 mt-[55px] md:mt-[60px]",
        props.className
      )}
    >
      <div className="container max-w-[1240px] mx-auto px-4 pt-[60px] pb-[100px] lg:px-5">
        <div className="flex flex-col lg:flex-row items-center justify-between max-lg:gap-[30px]">
          <LogoIcon />
          <div className="flex flex-col md:flex-row items-center max-md:gap-[30px]">
            <div className="flex flex-row max-md:flex-wrap max-md:justify-around max-md:gap-5">
              {FOOTER_LINKS.map((i, index) => (
                <div
                  key={i.title}
                  className="relative not-first:px-[15px] first:pr-[15px]"
                >
                  <div key={i.title} className="font-medium text-base">
                    {i.title}
                  </div>
                  {/* <div className="w-[1px] h-[80%] not-first:px-[15px] first:pr-[15px] border-r border-red" /> */}
                  <div
                    className={classNames(
                      "absolute right-0 top-1/2 -translate-y-1/2 hidden h-[60%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray3/25 lg:block",
                      {
                        "hidden!": index === FOOTER_LINKS.length - 1,
                      }
                    )}
                  />
                </div>
              ))}
            </div>
            <div className="w-full md:w-fit rounded-[5px] py-2 px-3.5 border border-secondary/30 flex flex-row items-center justify-between md:justify-start cursor-pointer select-none text-btn-base font-medium">
              English <ChevronRight1 />
            </div>
          </div>
        </div>
        <div className="text-sm leading-5 font-medium text-secondary/60 flex flex-col md:flex-row items-center justify-between pt-[30px] md:pt-5 mt-[30px] md:mt-5 gap-2.5 border-t border-neutral-gray3/25">
          <div>©2025 TRUNK9. All Rights Reserved.</div>
          <div className="flex flex-row items-center gap-3.5">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
