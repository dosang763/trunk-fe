import React, { BaseHTMLAttributes } from "react";
import cn from "classnames";
import Link from "next/link";

export function Branding({ className }: BaseHTMLAttributes<HTMLAnchorElement>): React.ReactElement {
  return (
    <Link href="/">
      <a
        className={cn(
          "w-[100px] flex justify-center items-center font-bold select-none",
          "tablet:static tablet:h-branding",
          "bg-contain bg-center bg-no-repeat",
          className,
        )}
      >
        BRANDING
      </a>
    </Link>
  );
}
