import classNames from "classnames";
import { PropsWithChildren } from "react";

interface AppDividerProps {
  className?: string;
  classNameRoot?: string;
  classNameContent?: string;
}

const AppDivider = ({
  children,
  className,
  classNameRoot,
  classNameContent,
}: PropsWithChildren<AppDividerProps>) => {
  return (
    <div
      className={classNames(
        "relative flex items-center justify-center",
        classNameRoot
      )}
    >
      <div className="absolute inset-0 flex items-center">
        <div
          className={classNames(
            "w-full h-px bg-gradient-to-r from-neutral-gray2/16 to-neutral-gray2/16",
            className
          )}
        />
      </div>
      <div>
        {children && (
          <div
            className={classNames(
              "relative z-10 bg-white px-3 py-1.5 dark:bg-primary2",
              "text-sm leading-[20px] font-medium text-secondary/60 dark:text-neutral-gray8/60",
              classNameContent
            )}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppDivider;
