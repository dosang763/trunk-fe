"use client";
import ArrowFillDown24Icon from "@/public/icons/Arrow-Fill-Down24.svg";

import classNames from "classnames";
import React, { useState, useEffect, useCallback } from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";
import { usePopper } from "react-popper";

export type TOption = {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
};
export interface AppSelectBoxProps {
  label?: string;
  rootClassName?: string;
  className?: string;
  textClassName?: string;
  placeHolder?: string;
  error?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>
    | undefined;
  options: TOption[];
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  customOpacityQA?: string;
}
const AppSelectBox = ({
  label,
  rootClassName,
  className,
  textClassName,
  placeHolder = "Select an option",
  error,
  options,
  value,
  defaultValue,
  onChange,
  customOpacityQA,
}: AppSelectBoxProps) => {
  const [referenceElement, setReferenceElement] =
    useState<HTMLButtonElement | null>(null);
  const [popperElement, setPopperElement] = useState<HTMLDivElement | null>(
    null
  );
  //   const [arrowElement, setArrowElement] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<TOption | null>(
    () => options.find((option) => option.value === defaultValue) || null
  );
  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: "bottom-start",
    modifiers: [
      { name: "offset", options: { offset: [0, 8] } },
      //   { name: "arrow", options: { element: arrowElement } },
    ],
  });
  const handleItemOnClick = useCallback(
    (option: TOption) => {
      if (option.value === selected?.value) return;
      setSelected(option);
      onChange?.(option.value);
    },
    [onChange, selected]
  );

  useEffect(() => {
    if (value) {
      const valueIndex = options.find((option) => option.value === value);
      if (valueIndex) setSelected(valueIndex);
    } else {
      setSelected(null);
    }
  }, [options, value]);
  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        referenceElement &&
        !referenceElement.contains(event.target as Node) &&
        popperElement &&
        !popperElement.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, referenceElement, popperElement]);

  return (
    <div className={classNames("relative inline-block", className)}>
      {label && (
        <div className={classNames(
          "text-btn-sm font-semibold text-primary2 mb-2 dark:text-primary2",
          customOpacityQA
        )}>
          {label}
        </div>
      )}
      <button
        type="button"
        ref={setReferenceElement}
        onClick={() => setOpen((prev) => !prev)}
        className={classNames(
          "relative px-4 py-3 flex items-center cursor-pointer",
          "border border-black/10 rounded-lg dark:border-black/10 !outline-none",
          "transition-all ease-in-out duration-300",
          "min-w-[120px] w-full",
          {
            // "cursor-not-allowed text-black bg-black/10 border-black/10":
            //   disabled,
            "border-primary!": !!error,
            "border-black!": open,
          },
          rootClassName
        )}
        // className="px-4 py-2 border rounded bg-white"
      >
        <div
          className={classNames(
            "text-primary2 dark:text-primary2 text-btn-base mr-5 flex flex-row items-center font-medium",
            customOpacityQA,
            textClassName
          )}
        >
          {selected?.label || placeHolder}
        </div>
        <div
          className={classNames(
            "absolute top-1/2 right-[12px] -translate-y-1/2",
            "transition-transform duration-300",
            {
              "rotate-180 ": open,
              //   "opacity-50": disabled,
            }
          )}
        >
          <ArrowFillDown24Icon className={classNames("dark:text-primary2", customOpacityQA)} />
        </div>
      </button>

      {open && (
        <div
          ref={setPopperElement}
          style={styles.popper}
          {...attributes.popper}
          className={classNames(
            "z-10 bg-white py-[8px] rounded-md drop-shadow-[0px_5px_20px_rgba(0,0,0,0.1)] min-w-[120px] w-full dark:bg-white dark:border dark:border-neutral-gray8/30"
          )}
        >
          {/* <div
            ref={setArrowElement}
            style={styles.arrow}
            className="w-3 h-3 bg-white rotate-45 absolute"
          /> */}
          {/* <div className="p-2 hover:bg-gray-100 cursor-pointer">Option 1</div>
          <div className="p-2 hover:bg-gray-100 cursor-pointer">Option 2</div>
          <div className="p-2 hover:bg-gray-100 cursor-pointer">Option 3</div> */}
          {(!options || options.length === 0) && (
            <div
              className={classNames(
                "px-4 py-1 text-base",
                "flex flex-row items-center"
              )}
            >
              No data
            </div>
          )}

          {options?.map((option, index) => (
            <div
              onClick={() => {
                setOpen((prev) => !prev);
                handleItemOnClick(option);
              }}
              key={index}
              className={classNames(
                "px-4 py-3 text-base",
                "hover:bg-neutral-100",
                "hover:dark:bg-black/20 dark:text-primary2 ",
                "flex flex-row items-center",
                // option.value === selected.value &&
                //   showSelected &&
                //   "text-[#00A0F2] justify-between",
                // optionClass,
                // optionHoverColorText ||
                "hover:text-secondary-3 hover:dark:text-secondary-3"
              )}
            >
              <div
                className={classNames(
                  "flex"
                  // showSelected && "gap-[5px] items-center"
                )}
              >
                {option.icon && (
                  <div className="h-5 w-5 mr-3">{option.icon}</div>
                )}
                {option.label}
              </div>
              {/* {showSelected && option.value === selected.value && (
                          <OptionSelectedTick />
                        )} */}
            </div>
          ))}
        </div>
      )}

      {typeof error === "string" && (
        <span className="mt-2 text-btn-sm text-error">{error}</span>
      )}
    </div>
  );
};

export default AppSelectBox;
