"use client";

import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import React, { useCallback } from "react";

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
    [dispatch]
  );

  return (
    <label
      className={classNames(
        "inline-flex items-center cursor-pointer",
        className
      )}
      onClick={handleToggleThemeButton}
    >
      <input type="checkbox" className="sr-only peer" />
      <div
        className="flex items-center relative w-10 h-3 
      bg-charcoal-gray rounded-full peer peer-checked:after:translate-x-full 
      rtl:peer-checked:after:-translate-x-full
      after:content-['R'] after:font-bold after:text-[10px] after:text-white after:text-center
      after:leading-[100%] after:flex after:items-center after:justify-center
      after:absolute after:top-1/2 after:-translate-y-1/2 
      after:bg-charcoal-gray after:border-charcoal-gray after:border 
      after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary peer-checked:after:bg-primary peer-checked:after:border-primary
      after:shadow-1"
      ></div>
    </label>
  );

  return (
    <div
      className={classNames(
        className,
        "relative flex p-0.5 justify-between items-center",
        "after:h-[22px] after:w-[22px] after:rounded-full after:bg-Primary-Primary after:dark:bg-[#3E3E41] after:absolute after:transition-all after:duration-200",
        "after:shadow-[0px_1px_3px_1px_#00000026,_0px_1px_2px_0px_#0000004D]",
        "after:content-['R'] after:text-[10px] after:text-white after:flex after:items-center after:justify-center after:font-extrabold after:cursor-pointer after:select-none",
        "cursor-pointer",
        {
          "after:translate-x-full": theme === "dark",
        }
      )}
      onClick={handleToggleThemeButton}
    >
      <div className="w-10 h-3 rounded-full bg-Primary-Primary dark:bg-[#3E3E41]"></div>
    </div>
  );
};
