"use client";

import HamburgerIcon from "@repo/assets/icons/Hamburger.svg";
import CloseIcon from "@repo/assets/icons/Close1.svg";

import classNames from "classnames";
import React, { useEffect, useState } from "react";
import AppButton from "@/components/base/AppButton";

const DrawerNav = () => {
  // const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hasShadow, setHasShadow] = useState(false);
  // const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [prevScrollY, setPrevScrollY] = useState(0);

  // const handleMenuToggle = (label: string) => {
  //   setOpenMenu(openMenu === label ? null : label);
  // };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHasShadow(currentScrollY > 0);
      setPrevScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollY]);

  useEffect(() => {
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

  // const isActive = (path: string): boolean =>
  //   location.pathname.startsWith(path);

  // const isNavActive = (nav: (typeof USER_NAVIGATE)[number]) =>
  //   isActive(nav.path) ||
  //   (nav.nested && nav.nested.some((subNav) => isActive(subNav.path)));

  return (
    <div className="block lg:hidden abc">
      {/* h-16 */}
      <div className="h-12 px-4 flex flex-row justify-between items-center">
        <AppButton
          variant="custom"
          className="h-full tracking-widest"
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
        >
          <HamburgerIcon />
        </AppButton>
      </div>
      <div className="relative z-10">
        {isDrawerOpen && (
          <div
            onClick={() => setIsDrawerOpen(false)}
            className={classNames(
              "fixed inset-0 bg-gray-500/75 transition-opacity"
            )}
          ></div>
        )}

        <div
          className={classNames(
            "fixed inset-y-0 overflow-hidden transform transition-transform duration-300",
            "pointer-events-none flex max-w-full pr-0 left-0",
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="pointer-events-auto relative w-screen h-screen">
            <div className="flex h-full flex-col overflow-y-scroll bg-white pb-6 shadow-xl pt-12">
              <div onClick={() => setIsDrawerOpen(false)}>
                <CloseIcon />
              </div>
              <div className="px-4 sm:px-6">
                <h2
                  className="text-base font-semibold text-gray-900"
                  id="slide-over-title"
                >
                  Panel title
                </h2>
              </div>
              <div className="relative mt-6 flex-1 px-4 sm:px-6"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawerNav;
