import LogoSmiletoon from "@/public/logos/logo-smiletoon.svg";

import AppLink from "@/components/base/AppLink";
import { HEADER_NAV_LINKS } from "@/constants/links";
import classNames from "classnames";
import { Link, usePathname } from "@/i18n/routing";
import { IMenuHeaderItem } from "@/stores/menu/menuHeaderService.type";

export default function MiddleHeader({ menu }: { menu: IMenuHeaderItem[] }) {
  const pathname = usePathname();
  console.log(pathname, "pathname");
  console.log(menu, "menu");
  return (
    <div className={classNames("flex gap-10 flex-row items-center")}>
      <Link href="/" passHref className="relative cursor-pointer">
        <LogoSmiletoon />
      </Link>

      <div className="hidden lg:flex flex-row items-center gap-4 3lg:gap-[30px] text-white font-medium">
        {menu.map((nav, i) => {
          // Convert key from snake_case to kebab-case for URL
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
                "text-lg py-1.5",
                isActive ? "text-primary" : "text-white"
              )}
              exact
            >
              {nav.value}
            </AppLink>
          );
        })}
      </div>
    </div>
  );
}
