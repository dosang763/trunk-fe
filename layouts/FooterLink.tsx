"use client";

import { FOOTER_LINKS } from "@/constants/links";
import useModal from "@/hooks/useModal";
import classNames from "classnames";
import { Link } from "@/i18n/routing";

interface FooterLinkProps {
  isRestrictPage?: boolean;
  isDarkMode?: boolean;
}

const FooterLink = ({ isRestrictPage = false, isDarkMode = false }: FooterLinkProps) => {
  const { openModal } = useModal();

  return (
    <div className="flex flex-row max-md:flex-wrap max-md:justify-around max-md:gap-5">
      {FOOTER_LINKS.map((i, index) => (
        <div
          key={i.title}
          className="relative not-first:px-[15px] first:pr-[15px]"
        >
          {i.type === "link" ? (
            <Link passHref href={i.href}>
              <div
                key={i.title}
                className={classNames(
                  "font-medium text-base cursor-pointer",
                  isRestrictPage 
                    ? isDarkMode ? "text-white" : "text-black"
                    : "dark:text-white"
                )}
              >
                {i.title}
              </div>
            </Link>
          ) : (
            <div
              key={i.title}
              className={classNames(
                "font-medium text-base cursor-pointer",
                isRestrictPage 
                  ? isDarkMode ? "text-white" : "text-black"
                  : "dark:text-white"
              )}
              onClick={() =>
                i.typeModal
                  ? openModal({
                      type: i.typeModal,
                    })
                  : null
              }
            >
              {i.title}
            </div>
          )}
          {/* <div className="w-[1px] h-[80%] not-first:px-[15px] first:pr-[15px] border-r border-red" /> */}
          <div
            className={classNames(
              "absolute right-0 top-1/2 -translate-y-1/2 hidden h-[60%] min-h-[1em] w-px self-stretch border-t-0 lg:block",
              isRestrictPage 
                ? isDarkMode ? "bg-neutral-gray3/35" : "bg-neutral-gray3/25"
                : "bg-neutral-gray3/25 dark:bg-neutral-gray3/35",
              {
                "hidden!": index === FOOTER_LINKS.length - 1,
              }
            )}
          />
        </div>
      ))}
    </div>
  );
};

export default FooterLink;
