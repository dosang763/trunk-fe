"use client";

// import CaretDown20Icon from "@repo/assets/icons/CaretDown20.svg";
// import CheckIcon from "@repo/assets/icons/Check.svg";
// import SearchIcon from "@repo/assets/icons/Search.svg";
// import CloseIcon from "@repo/assets/icons/Close.svg";

import classNames from "classnames";
import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";
import AppInput from "../AppInput";
import { usePopper } from "react-popper";
import { useWindowResize } from "../../../hooks/useWindowResize";

export interface OptionSelect {
  value: string;
  label?: string;
  labelTrans?: string;
  code?: string;

  icon?: React.ReactNode;
}

export interface AppSelectProps {
  label?: string | React.ReactNode;
  options: OptionSelect[];
  value?: string;
  onChange?: (_value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>
    | undefined;
  enableSearch?: boolean;
  background?: string;
  height?: string;
  borderColor?: string;
  classNameAddition?: {
    option?: React.HTMLAttributes<unknown>["className"];
  };
  required?: boolean;
  classNameContainer?: string;
  classNameInput?: string;
  classNameLabel?: string;
}

const AppSelect = forwardRef<HTMLDivElement, AppSelectProps>(function AppSelect(
  {
    label,
    options,
    value = "",
    onChange,
    placeholder,
    disabled = false,
    className = "",
    error,
    enableSearch = false,
    // background,
    // height,
    // borderColor,
    // classNameAddition,
    required,
    classNameContainer,
    classNameInput,
    classNameLabel,
  },
  ref
) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const selectRef = useRef<HTMLDivElement>(null);
  const sizeWindow = useWindowResize();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (selectedValue: string) => {
    onChange?.(selectedValue);
    setIsOpen(false);
    setSearchTerm("");
  };

  // const handleClearSearch = () => {
  //   setSearchTerm("");
  // };

  const filteredOptions = useMemo(
    () =>
      options.filter((option) =>
        (option.label ?? "")
          .toString()
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ),
    [options, searchTerm]
  );

  const selected = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const [buttonRef, setButtonRef] = useState<HTMLInputElement | null>(null);
  const [popperRef, setPopperRef] = useState<HTMLElement | null>(null);

  const { styles, attributes } = usePopper(buttonRef, popperRef, {
    placement: "bottom-end",
    strategy: "fixed",
  });

  useEffect(() => {
    if (buttonRef && popperRef) {
      const width = buttonRef.offsetWidth;
      popperRef.style.width = `${width}px`;
    }
  }, [buttonRef, isOpen, popperRef, sizeWindow]);

  useEffect(() => {
    if (isOpen && buttonRef) {
      buttonRef?.focus();
    }
  }, [buttonRef, isOpen]);

  return (
    <div
      className={`w-full flex flex-col bg-white ${classNameContainer}`}
      ref={ref}
    >
      {label && (
        <label
          className={`text-base text-neutral font-extrabold ${classNameLabel}`}
        >
          {label} {required && <span className="text-error">*</span>}
        </label>
      )}
      <div className={classNames("relative", className)} ref={selectRef}>
        <AppInput
          ref={setButtonRef}
          required
          readOnly
          variant="outlined"
          value={selected?.label || ""}
          // onKeyDown={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
          style={{
            caretColor: "transparent",
          }}
          // renderSuffixInput={
          //   <CaretDown20Icon
          //     onClick={() => {
          //       buttonRef?.focus();
          //       const event = new Event("click", { bubbles: true });
          //       buttonRef?.dispatchEvent(event);
          //     }}
          //     onMouseDown={(e: React.MouseEvent<SVGElement, MouseEvent>) => {
          //       e.preventDefault();
          //       buttonRef?.focus();
          //     }}
          //     className={`transform transition-all duration-200 cursor-pointer ${
          //       isOpen ? "rotate-180" : ""
          //     }`}
          //   />
          // }
          placeholder={placeholder}
          classNameInput={`select-none ${classNameInput}`}
          error={error}
          onClick={() => !disabled && setIsOpen(!isOpen)}
        />
        {isOpen && !disabled && (
          <ul
            ref={setPopperRef}
            style={styles.popper}
            {...attributes.popper}
            className={classNames(
              "absolute z-10 w-full min-w-[150px] max-h-64 overflow-auto flex flex-col gap-1 shadow-sm custom-scrollbar",
              "border border-neutral-gray5",
              "bg-white",
              " transition-all duration-300",
              {
                "pt-0": enableSearch,
              }
            )}
          >
            {enableSearch && (
              <div className="sticky top-0 flex items-center bg-white">
                <AppInput
                  placeholder="Search"
                  variant="outlined"
                  classNameInput="rounded-xs focus:border-neutral-gray5!"
                  className="px-3 pt-3"
                  // renderPrefixInput={<SearchIcon />}
                  // renderSuffixInput={
                  //   searchTerm ? (
                  //     <CloseIcon onClick={handleClearSearch} />
                  //   ) : null
                  // }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value.trimStart())}
                />
              </div>
            )}

            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={option.value + option.label + index}
                  className={classNames(
                    "flex items-center cursor-pointer text-neutral hover:bg-neutral-100 hover:text-blue w-full",
                    "flex items-center space-x-2 cursor-pointer",
                    {
                      "bg-neutral-gray3": value === option.value,
                      "px-4 py-2.5": !option.icon,
                      "px-3 py-[5px]": option.icon,
                    }
                  )}
                  onClick={() => handleSelect(option.value)}
                >
                  <div className="flex gap-1 justify-between items-center w-full">
                    <div className="flex gap-1 items-center">
                      {option.icon}
                      {option.label}
                    </div>
                    {option.code && (
                      <div className="text-gray-500">{option.code}</div>
                    )}
                  </div>
                  {/* {value === option.value && <CheckIcon className="shrink-0" />} */}
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-sm text-gray-500">No data</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
});

export default AppSelect;
