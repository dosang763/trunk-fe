// import ArrowRightIcon from "@repo/assets/icons/ArrowRight.svg";

import React from "react";
import classNames from "classnames";

type Size = "s" | "m" | "l";
type Color = "primary" | "secondary" | "tertiary";
//  | "secondary" | "info" | "error";
type variant = "contained" | "outlined" | "plain" | "custom" | "outlinedNotifications" | "outlinedFAQ";

const sizeClasses: {
  [key in Size]: React.HTMLAttributes<HTMLButtonElement>["className"];
} = {
  s: "py-2 px-2.5 text-btn-sm font-medium",
  m: "py-[11px] px-3.5 text-btn-base font-medium",
  l: "py-[13px] px-5 text-btn-lg font-semibold",
};

export interface AppButtonProps {
  children?: React.ReactNode;
  label?: string;
  color?: Color;
  variant?: variant;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  size?: keyof typeof sizeClasses;
  style?: React.HTMLAttributes<HTMLButtonElement>["style"];
}

const AppButton: React.FC<AppButtonProps> = ({
  children,
  label,
  color = "primary",
  variant = "contained",
  onClick,
  className,
  disabled = false,
  icon,
  type = "button",
  size = "m",
  style,
}) => {
  const colorMap = {
    primary: {
      contained:
        "bg-primary text-white border border-transparent hover:bg-primary disabled:bg-disabled/12 disabled:text-secondary/30",
      outlined:
        "bg-transparent border border-primary hover:border-primary text-primary hover:text-primary disabled:border-secondary/30 disabled:text-secondary/30",
      plain:
        "bg-white border border-transparent text-primary hover:text-primary disabled:bg-white disabled:text-secondary/30",
      custom: "",
      outlinedNotifications: "",
      outlinedFAQ:"bg-transparent border border-secondary/30 text-primary2 disabled:border-secondary/30 disabled:text-secondary/30",
    },
    secondary: {
      contained:
        "bg-primary2 text-white border border-transparent hover:bg-primary2 disabled:bg-disabled/12 disabled:text-secondary/30  dark:bg-white dark:text-primary2 dark:hover:bg-amber-50",
      outlined:
        "bg-transparent border border-primary2 hover:border-primary2 text-primary2 hover:text-primary2 disabled:border-secondary/30 disabled:text-secondary/30",
      plain:
        "bg-white border border-transparent text-primary2 hover:text-primary2 disabled:bg-white disabled:text-secondary/30",
      custom:
        "bg-disabled/12  dark:bg-disabled/25 text-secondary/30 dark:text-neutral-gray8/30 text-[18px] font-semibold",
      outlinedNotifications: "",
      outlinedFAQ:"bg-transparent border border-secondary/30 text-primary2 disabled:border-secondary/30 disabled:text-secondary/30",
    },
    tertiary: {
      contained:
        "bg-primary1 text-primary border border-transparent hover:bg-primary1 disabled:bg-disabled/12 disabled:text-secondary/30",
      outlined:
        "bg-transparent border border-secondary/30 dark:border-neutral-gray8/30 text-primary2 disabled:border-secondary/30 disabled:text-secondary/30 dark:text-white dark:bg-primary2",
      outlinedNotifications:
        "bg-transparent border border-secondary/30 text-primary2 disabled:border-secondary/30 disabled:text-secondary/30",
      plain:
        "bg-white border border-transparent text-primary2 hover:text-primary2 disabled:bg-white disabled:text-secondary/30",
      custom: "",
      outlinedFAQ:"bg-transparent border border-secondary/30 text-primary2 disabled:border-secondary/30 disabled:text-secondary/30",
    },
  };
  const styles = colorMap[color];
  const buttonClasses = classNames(
    "flex items-center justify-center text-nowrap transition-all cursor-pointer rounded-[5px]",
    styles[variant],
    {
      "cursor-not-allowed! text-neutral-gray5": disabled,
      // "text-neutral-gray5!": disabled && variant === "plain",
    },
    variant !== "custom" && sizeClasses[size],
    className
  );

  return (
    <button
      onClick={onClick}
      className={buttonClasses}
      disabled={disabled}
      aria-disabled={disabled}
      type={type}
      style={style}
    >
      {label || children}
      {icon && <span className="rounded-[5px]">{icon}</span>}
    </button>
  );
};

export default AppButton;
