"use client";

import { DetailedHTMLProps, HTMLAttributes } from "react";
import classNames from "classnames";
import { usePathname } from "next/navigation";

export default function Main(
  props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
) {
  const pathname = usePathname();
  const isHelpPage = pathname?.includes("/help");
  return (
    <main
      {...props}
      className={classNames(
        "min-h-[calc(100vh-48px)] lg:min-h-[calc(100vh-64px)] bg-white pb-[100px]",
        isHelpPage ? "dark:bg-white" : "dark:bg-primary2",
        props.className
      )} // pb-[55px] md:pb-[60px]
    />
  );
}
