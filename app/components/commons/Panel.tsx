import classNames from "classnames";
import React, { BaseHTMLAttributes } from "react";

interface IPanelProps extends Omit<BaseHTMLAttributes<HTMLDivElement>, "isShadow"> {
  isShadow?: boolean;
}

function Panel({ children, className, isShadow = true, ...props }: IPanelProps) {
  return (
    <div
      className={classNames(
        "rounded-2xl bg-white select-none dark:bg-[#232323]",
        {
          "shadow-[-2px_-2px_8px_rgba(185,185,185,0.05),4px_8px_16px_rgba(150,156,187,0.07)]":
            isShadow,
        },
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Panel;
