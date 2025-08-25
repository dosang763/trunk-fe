"use client";

import { DAYList } from "@/constants/const";
import { EDAYS } from "@/constants/enum";
import classNames from "classnames";
import { useTranslations } from "next-intl";

interface DayOfWeekFilterProps {
  selectedDay?: string;
  onClick?: (day: EDAYS | string) => void;
  className?: string;
}

const DayOfWeekFilter = ({
  selectedDay = "",
  onClick,
  className,
}: DayOfWeekFilterProps) => {
  const t = useTranslations("common");
  return (
    <div
      className={classNames(
        "flex flex-row flex-wrap justify-between md:justify-start items-center gap-1.5 md:gap-[60px]",
        className
      )}
    >
      {[{ value: "", label: "all" }, ...DAYList].map((day) => (
        <div
          key={day.value}
          onClick={() => onClick?.(day.value)}
          className={classNames(
            "min-h-[51px] h-full pt-2.5 text-base font-medium text-primary2 select-none cursor-pointer dark:text-white",
            "transition-all duration-75 ease-in-out",
            "border-b-[3px] border-transparent",
            {
              "font-bold! border-primary2! dark:border-white!":
                selectedDay === day.value,
            }
          )}
        >
          {t(`${day.label.toLowerCase()}`)}
        </div>
      ))}
    </div>
  );
};

export default DayOfWeekFilter;
