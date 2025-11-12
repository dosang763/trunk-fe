"use client";
import classNames from "classnames";
import React, { BaseHTMLAttributes, useEffect, useState } from "react";
import RightHeader from "./RightHeader";
import MiddleHeader from "./MiddleHeader";
import { HEADER_NAV_LINKS } from "@/constants/links";
import AppLink from "@/components/base/AppLink";
import { AuthService } from "@/stores/auth/AuthService";
import { MenuHeaderService } from "@/stores/menu/menuHeaderService";
import { IMenuHeaderItem } from "@/stores/menu/menuHeaderService.type";
import { usePathname } from "@/i18n/routing";
import { useTranslations } from "next-intl";
interface Props extends BaseHTMLAttributes<HTMLDivElement> {
  bAlwaysOnTop?: boolean;
  className?: string;
}

export default function Header({
  bAlwaysOnTop,
  className,
}: Props): React.ReactElement {
  const t = useTranslations("common");
  const [menu, setMenu] = useState<IMenuHeaderItem[]>([]);
  const pathname = usePathname();
  const getMenu = async () => {
    const response = await MenuHeaderService.getMenu({
      group: "ui_menu",
      status: "active",
    });
    setMenu(response.data.data);
  };

  useEffect(() => {
    getMenu();
  }, []);

  const isRestrictPage = pathname.includes("/restrict");
  return (
    <div>
      <header
        className={classNames(
          {
            "!z-20": bAlwaysOnTop,
            sticky: bAlwaysOnTop,
            "top-0": bAlwaysOnTop,
          },
          "bg-primary2 dark:bg-primary2 lg:dark:border-b lg:dark:border-neutral-gray8/16 transition-colors",
          className
        )}
      >
        <div className="container max-w-6xl1 mx-auto flex flex-row items-center justify-between h-[60px] lg:h-[70px] px-5">
          <MiddleHeader menu={menu} />
          <RightHeader />
        </div>
      </header>
      <div
        className={classNames(
          "flex flex-row lg:hidden min-h-[50px] bg-secondary2 justify-around items-center gap-4 3lg:gap-[30px] text-white font-medium",
          isRestrictPage && "hidden lg:block"
        )}
      >
        {menu.map((nav, i) => {
          const urlPath =
            nav.key === "" ? "/" : `/${nav.key.replace(/_/g, "-")}`;

          const isActive =
            nav.key === ""
              ? pathname === "/"
              : pathname === urlPath || pathname.startsWith(`${urlPath}/`);

          return (
            <AppLink
              key={i}
              to={urlPath}
              className={classNames(
                "text-[15px] py-1.5",
                isActive ? "text-primary" : "text-white"
              )}
              style={{ fontFamily: "var(--font-metropolitano), sans-serif" }}
            >
              {t(`menu-header.${nav.value}`)}
            </AppLink>
          );
        })}
      </div>
    </div>
  );
}
