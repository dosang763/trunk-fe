import LogoIcon from "@repo/assets/icons/Logo.svg";

import { DetailedHTMLProps, HTMLAttributes } from "react";
import MiddleHeader from "./MiddleHeader";
import RightHeader from "./RightHeader";
import Link from "next/link";

export default function Header(
  props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
) {
  return (
    <header {...props} className="h-[64px] z-[99] hidden lg:block">
      <div className="container mx-auto px-5 h-full max-w-full">
        <div className="h-full flex flex-row items-center justify-between gap-4">
          <Link href="/" className="flex flex-row items-end space-x-1.5">
            <LogoIcon />
            <span className="font-semibold text-base uppercase leading-[10px]">
              OFFICIAL
            </span>
          </Link>
          <MiddleHeader />
          <RightHeader />
        </div>
      </div>
    </header>
  );
}
