"use client";

import ChevronRight1 from "@/public/icons/chevron-right1.svg";

import useAccessibility from "@/hooks/useAccessibility";

const SwitchLocale = () => {
  const { languageName, openModalLocale } = useAccessibility();
  return (
    <div
      className="w-full md:w-fit rounded-[5px] py-2 px-3.5 border border-secondary/30 dark:border-neutral-gray8/30 flex flex-row items-center justify-between md:justify-start cursor-pointer select-none text-btn-base font-medium dark:text-white"
      onClick={openModalLocale}
    >
      {languageName} <ChevronRight1 className="dark:text-white" />
    </div>
  );
};

export default SwitchLocale;
