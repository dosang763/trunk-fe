"use client";

import LogoTrunkIcon from "@/public/icons/logo-trunk.svg";
import classNames from "classnames";

interface IDisplayEmptyItemsProps {
  lengthItem: number;
  className?: string;
}

const DisplayEmptyItems = ({
  lengthItem,
  className,
}: IDisplayEmptyItemsProps) => {
  return Array.from({ length: lengthItem }, (_, index) => index).map((e) => (
    <div
      key={e + 100}
      className={classNames(
        "flex justify-center items-center bg-neutral-gray4 rounded-[5px] dark:bg-secondary2",
        className
      )}
    >
      <LogoTrunkIcon className="text-neutral-gray5/12" />
    </div>
  ));
};

export default DisplayEmptyItems;
