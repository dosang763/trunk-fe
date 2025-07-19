"use client";

// import ChevronDownArrow1Icon from "@repo/assets/icons/ChevronDownArrow1.svg";
// import KoreaLogo from "@repo/assets/images/KrFlag.png";
// import EnglandLogo from "@repo/assets/images/UsFlag.png";

import { useMemo, useRef, useState } from "react";
import classNames from "classnames";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
// import Image from "next/image";
import { useClickOutside } from "@/hooks/useClickOutside";

const SwitchLocaleOld = () => {
  const pathname = usePathname();
  const locale = useLocale();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const listLocaleSupport = useMemo(
    () => [
      {
        name: "English",
        value: "en",
        short: "EN",
        // icon: <Image src={EnglandLogo.src} alt="" width={20} height={20} />,
      },
      {
        name: "Korean",
        value: "kr",
        short: "KR",
        // icon: <Image src={KoreaLogo.src} alt="" width={20} height={20} />,
      },
    ],
    []
  );

  const localeSelect = useMemo(
    () => listLocaleSupport.find((item) => item.value === locale),
    [listLocaleSupport, locale]
  );

  const handleSwitchLocaleOld = (value: string) => {
    setOpen(false);

    if (locale === value) return;
    window.location.href = `/${value}/${pathname}${window.location.search}`;
  };

  useClickOutside([containerRef], () => {
    setOpen(false);
  });

  return (
    <div className="relative select-none w-fit" ref={containerRef}>
      <div
        className="flex flex-row items-center py-0 px-1.5 lg:px-2.5 lg:py-1.5 cursor-pointer bg-[#23232314]"
        onClick={() => setOpen(!open)}
      >
        {/* <div className="flex-1 w-4 h-4 lg:w-5 lg:h-5">{localeSelect?.icon}</div> */}
        <span className="ml-1 lg:ml-2 text-base leading-6 font-extrabold tracking-widest">
          {localeSelect?.short}
        </span>
        {/* <ChevronDownArrow1Icon
          className={`ml-2.5 transform transition-all duration-200 ${
            open ? "rotate-180" : ""
          }`}
        /> */}
      </div>
      {open && (
        <div
          className={classNames("absolute z-[2] mt-1 right-0 bg-white w-full")}
          style={{
            boxShadow: "0px 12px 56px 0px #061C3D1F",
          }}
        >
          {listLocaleSupport.map((item) => (
            <div
              key={item.value}
              className="flex flex-row items-center px-4 py-2 cursor-pointer hover:bg-neutral-200 first:rounded-t-[inherit] last:rounded-b-[inherit]"
              onClick={() => handleSwitchLocaleOld(item.value)}
            >
              {/* <div className="flex-1 w-4 h-4 lg:w-5 lg:h-5">{item.icon}</div> */}
              <span className="block ml-2 text-lg leading-6 select-none">
                {item.short}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SwitchLocaleOld;
