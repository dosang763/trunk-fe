import classNames from "classnames";
import React, { BaseHTMLAttributes } from "react";
import RightHeader from "./RightHeader";
import MiddleHeader from "./MiddleHeader";
import { HEADER_NAV_LINKS } from "@/constants/links";
import AppLink from "@/components/base/AppLink";
interface Props extends BaseHTMLAttributes<HTMLDivElement> {
  bAlwaysOnTop?: boolean;
  className?: string;
}

export default function Header({
  bAlwaysOnTop,
  className,
}: Props): React.ReactElement {
  return (
    <div>
      <header
        className={classNames(
          {
            "!z-20": bAlwaysOnTop,
            sticky: bAlwaysOnTop,
            "top-0": bAlwaysOnTop,
          },
          "bg-primary2 dark:bg-Dark-BG-Primary transition-colors",
          "border-b border-neutral-gray8/16",
          className
        )}
      >
        <div className="container max-w-6xl1 mx-auto flex flex-row items-center justify-between h-[60px] lg:h-[70px] px-5">
          <MiddleHeader />
          <RightHeader />
        </div>
      </header>
      <div className="flex flex-row lg:hidden min-h-[50px] bg-secondary2 justify-around items-center gap-4 3lg:gap-[30px] text-white font-medium">
        {HEADER_NAV_LINKS.map((nav, i) => (
          <AppLink
            key={i}
            to={nav.pathname}
            className="text-base py-1.5"
            activeClassName="text-primary border-b-2 border-primary"
          >
            {nav.label}
          </AppLink>
        ))}
      </div>
    </div>
  );
}
