"use client";

import LogoTrunkIcon from "@/public/icons/logo-trunk.svg";
import LogoTrunkDarkIcon from "@/public/icons/logo-footer-dark.svg";
import classNames from "classnames";
import { useTheme } from "@/hooks/useTheme";

interface IDisplayEmptyItemsProps {
  lengthItem: number;
  className?: string;
}

const DisplayEmptyItems = ({
  lengthItem,
  className,
}: IDisplayEmptyItemsProps) => {
  const { isDarkMode } = useTheme();
  console.log(isDarkMode, "isDarkMode");
  return Array.from({ length: lengthItem }, (_, index) => index).map((e) => (
    <div
      key={e + 100}
      className={classNames(
        "flex justify-center items-center bg-neutral-gray4 rounded-[5px] dark:bg-secondary2",
        className
      )}
    >
      {isDarkMode ? <LogoTrunkDarkIcon /> : <LogoTrunkIcon />}
    </div>
  ));
};

export default DisplayEmptyItems;
