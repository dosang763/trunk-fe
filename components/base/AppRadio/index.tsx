"use client";

import classNames from "classnames";
import React from "react";

type Size = "s" | "m" | "l";
interface Props {
  name?: string;
  value?: string | number | readonly string[];
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  classNameInput?: string;
  size?: Size;
}

function AppRadio({
  name,
  value,
  checked,
  defaultChecked,
  children,
  onChange,
  className,
  classNameInput,
  size = "m",
}: Props) {
  return (
    <label className={classNames("flex items-center", className)}>
      <input
        type="radio"
        name={name}
        value={value}
        {...(checked !== undefined ? { checked } : { defaultChecked })}
        onChange={onChange}
        className={classNames(
          "appearance-none relative cursor-pointer shrink-0",
          "border-2 border-secondary/30 rounded-full dark:border-neutral-gray8/30",
          "before:content-[''] before:bg-secondary/18 before:absolute before:inset-[6px] before:rounded-full",
          "checked:before:bg-white checked:bg-primary checked:border-primary dark:before:bg-neutral-gray8/16",
          {
            "w-7 h-7": size === "l",
            "w-6 h-6": size === "m",
            "w-3 h-3": size === "s",
          },
          classNameInput
        )}
      />
      {children ? (
        <div className="ml-2.5 dark:text-white cursor-pointer">{children}</div>
      ) : value ? (
        <div className="ml-2.5">{value}</div>
      ) : null}
    </label>
  );
}

export default AppRadio;
