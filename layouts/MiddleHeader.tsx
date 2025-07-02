import LogoTrunk from "@/public/icons/logo-trunk.svg";

import AppLink from "@/components/base/AppLink";
import { HEADER_NAV_LINKS } from "@/constants/links";
import classNames from "classnames";
import Link from "next/link";

export default function MiddleHeader() {
  return (
    <div className={classNames("flex gap-[24px] flex-row items-center")}>
      <Link href="/" passHref>
        <div className="w-[120px] h-[18px] relative cursor-pointer">
          <LogoTrunk className="text-[#F44336]" />
        </div>
      </Link>

      <div className="hidden lg:flex flex-row items-center gap-4 3lg:gap-[30px] text-white font-medium">
        {HEADER_NAV_LINKS.map((nav, i) => (
          <AppLink
            key={i}
            to={nav.pathname}
            className="text-lg py-1.5"
            activeClassName="text-primary"
            exact
          >
            {nav.label}
          </AppLink>
        ))}
      </div>
    </div>
  );
}
