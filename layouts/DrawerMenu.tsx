"use client";

// import Logo2Icon from "@repo/assets/icons/Logo2.svg";
// import HamburgerIcon from "@repo/assets/icons/Hamburger.svg";
// import InstagramLogo from "@repo/assets/icons/InstagramLogo.svg";
// import Close3Icon from "@repo/assets/icons/Close3.svg";

import { Link } from "@/i18n/routing";
import { useLayoutEffect, useState } from "react";
import SwitchLocale from "./SwitchLocaleOld";
import { useTranslations } from "next-intl";
import AppButton from "@/components/base/AppButton";
import { HEADER_NAV_LINKS } from "@/constants/links";
import AppLink from "@/components/base/AppLink";

const DrawerMenu = () => {
  const t = useTranslations("nav_links");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [prevScrollY, setPrevScrollY] = useState(0);

  useLayoutEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // setHasShadow(currentScrollY > 0);
      setPrevScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollY]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsDrawerOpen(false);
      }
    };

    if (isDrawerOpen && window.innerWidth < 1024) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
      setIsDrawerOpen(false);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isDrawerOpen]);

  return (
    <>
      {/* Header */}
      <header className="h-[48px] z-[99] block lg:hidden sticky top-0 left-0 right-0">
        <div className="mx-auto px-4 h-full">
          <div className="h-full flex flex-row items-center justify-between gap-4">
            <div className="flex flex-row justify-between items-center">
              <AppButton
                variant="custom"
                className="h-full tracking-widest"
                onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              >
                {/* {isDrawerOpen ? <Close1Icon /> : <HamburgerIcon />} */}
                <div className="relative w-6 h-6 overflow-hidden flex justify-center items-center">
                  {/* Hamburger */}
                  <div
                    className={`absolute transition-all duration-300 ease-in-out ${
                      isDrawerOpen
                        ? "opacity-0 -translate-y-2 scale-90"
                        : "opacity-100 translate-y-0 scale-100"
                    }`}
                  >
                    {/* <HamburgerIcon /> */}
                  </div>

                  {/* Close */}
                  <div
                    className={`absolute transition-all duration-300 ease-in-out ${
                      isDrawerOpen
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-2 scale-90"
                    }`}
                  >
                    {/* <Close3Icon /> */}
                  </div>
                </div>
              </AppButton>
            </div>
            <Link
              href="/"
              onClick={() => setIsDrawerOpen(false)}
              className="flex flex-row items-end space-x-1.5"
            >
              {/* <Logo2Icon /> */}
              <span className="font-semibold text-[11.79px] uppercase leading-[8px]">
                OFFICIAL
              </span>
            </Link>
            <SwitchLocale />
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsDrawerOpen(false)}
      />

      {/* Drawer - Fullscreen from top */}
      <div
        className={`fixed top-0 left-0 w-full h-full overflow-auto bg-white z-50 p-6 pt-[72px]
        transition-transform duration-300 ease-in-out ${
          isDrawerOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setIsDrawerOpen(false)}
          className="absolute top-4 left-4"
        >
          x
        </button>

        {/* Menu items */}
        <div className="mt-0 flex flex-col items-center space-y-2 text-lg font-medium uppercase">
          {HEADER_NAV_LINKS.map((nav, i) => (
            <AppLink
              key={i}
              to={nav.pathname}
              className="text-base uppercase font-extrabold py-[9px] tracking-widest"
              activeClassName="text-primary2 font-extrabold leading-6 uppercase"
              onClick={() => setIsDrawerOpen(false)}
            >
              {t(nav.label)}
            </AppLink>
          ))}
          <div className="py-1.5 px-2.5 mt-5 cursor-pointer bg-neutral-200">
            <Link
              href="https://www.instagram.com/ecojardinofficial/"
              target="_blank"
              className="flex flex-row items-center gap-1.5"
            >
              <span>{/* <InstagramLogo /> */}</span>
              <span className="font-semibold text-base uppercase">
                official instagram
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default DrawerMenu;
