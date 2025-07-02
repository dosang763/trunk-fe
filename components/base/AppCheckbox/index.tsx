"use client";

import classNames from "classnames";
import React from "react";

type Size = "s" | "m" | "l";
interface Props {
  checked?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  classNameInput?: string;
  size?: Size;
}

function AppCheckbox({
  checked,
  children,
  onChange,
  className,
  classNameInput,
  size = "m",
}: Props) {
  return (
    <div className={classNames("inline-flex items-center", className)}>
      <label className="flex items-center cursor-pointer">
        <div className="relative flex">
          <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className={classNames(
              "peer cursor-pointer transition-all appearance-none rounded border-2 border-secondary/30 checked:bg-primary checked:border-primary",
              {
                "w-7 h-7": size === "l",
                "w-5 h-5": size === "m",
                "w-3 h-3": size === "s",
              },
              classNameInput
            )}
          />
          <span className="absolute text-secondary/18 peer-checked:text-white top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
              stroke="currentColor"
              stroke-width="1"
            >
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              ></path>
            </svg>
          </span>
        </div>
        {children && <div className="ml-2.5">{children}</div>}
      </label>
    </div>
  );
}

export default AppCheckbox;
