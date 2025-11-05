"use client";

import ChevronRight18 from "@/public/icons/chevron-right18.svg";
import classNames from "classnames";

interface IDisplayCardListWrapperProps {
  title: string;
  onClickButtonRight?: () => void;
  renderButtonRight?: () => React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

const DisplayCardListWrapper = ({
  title,
  onClickButtonRight,
  renderButtonRight,
  children,
  className,
}: IDisplayCardListWrapperProps) => {
  return (
    <>
      <div
        className={classNames(
          "flex justify-between gap-2.5",
          {
            "flex-col md:flex-row items-baseline md:items-center":
              renderButtonRight,
            "flex-row items-end md:items-center": !renderButtonRight,
          },
          className
        )}
      >
        <div>
          <div className="flex justify-start gap-[5px]">
            <div className="text-[20px] leading-[28px] text-primary2 font-bold dark:text-white">
              {title}
            </div>
          </div>
        </div>
        {renderButtonRight ? (
          renderButtonRight()
        ) : onClickButtonRight ? (
          <div
            className="bg-grey border border-black/20 dark:border-[rgba(78,81,86,1)] bg-white dark:bg-primary2 rounded-[8px] cursor-pointer"
            onClick={onClickButtonRight}
          >
            <div className="px-2.5 py-2.5">
              <ChevronRight18 className=" dark:text-white" />
            </div>
          </div>
        ) : null}
      </div>
      {children}
    </>
  );
};

export default DisplayCardListWrapper;
