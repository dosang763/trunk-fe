import classNames from "classnames";
import Image from "next/image";
import React, { useCallback } from "react";
import { accessibilityActions } from "../../features/accessibility/accessibilitySlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((state) => state.accessibility);

  const handleToggleThemeButton = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();

      dispatch(accessibilityActions.toggleTheme());
    },
    [dispatch],
  );

  return (
    <div
      className={classNames(
        className,
        "h-8 w-16 border border-[#343434] rounded-2xl bg-white dark:bg-[#2C2C2C] relative flex p-0.5 justify-between items-center",
        "after:h-7 after:w-7 after:rounded-full after:bg-[#8E8E8E] after:absolute after:transition-all after:duration-200",
        "cursor-pointer my-auto",
        {
          "after:translate-x-full": theme === "dark",
        },
      )}
      onClick={handleToggleThemeButton}
    >
      <div className="w-6 h-6 p-0.5 select-none touch-none">
        <Image
          src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/dark-theme.png`}
          alt=""
          height="24px"
          width="24px"
        />
      </div>
      <div className="w-6 h-6 p-0.5 select-none touch-none">
        <Image
          src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/light-theme.png`}
          alt=""
          height="24px"
          width="24px"
        />
      </div>
    </div>
  );
};
