"use client";

import { DetailedHTMLProps, HTMLAttributes } from "react";
import classNames from "classnames";
import { usePathname } from "next/navigation";

export default function Main(
  props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
) {
  const pathname = usePathname();
  const isHelpPage = pathname?.includes("/help/");
  const isRestrictPage = pathname?.includes("/restrict");
  const isSubscriptionPage = pathname?.includes("/subscription");
  return (
    <main
      {...props}
      className={classNames(
        "min-h-[calc(100vh-323px)] lg:min-h-[calc(100vh-350px)]",
        isHelpPage ? "dark:bg-primary2" : "dark:bg-primary2",
        isRestrictPage && "bg-primary2  lg:min-h-auto",
        isHelpPage && "lg:min-h-auto ",
        !isRestrictPage && "bg-white",
        !isRestrictPage && !isSubscriptionPage && "pb-[50px]",
        props.className
      )} // pb-[55px] md:pb-[60px]
    />
  );
}
