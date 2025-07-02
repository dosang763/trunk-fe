"use client";

import CaretDown20Icon from "@repo/assets/icons/CaretDown20.svg";
// import CheckIcon from "@repo/assets/icons/Check.svg";
import SearchIcon from "@repo/assets/icons/Search.svg";
import Close1Icon from "@repo/assets/icons/Close1.svg";

import classNames from "classnames";
import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";
import AppInput from "../AppInput";
import { usePopper } from "react-popper";
// import { FixedSizeList as List } from "react-window";
import { useWindowResize } from "../../../hooks/useWindowResize";

export interface OptionSelect {
  value: string;
  label?: string;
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
  textNoData?: React.ReactNode;
  placeholderSearch?: string;
}

const AppSelectFlag = forwardRef<HTMLDivElement, AppSelectProps>(
  function AppSelect(
    {
      label,
      options,
      value = "",
      // onChange,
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
      // classNameInput,
      classNameLabel,
      placeholderSearch = "Search",
      // textNoData = "No data",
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

    // const handleSelect = (selectedValue: string) => {
    //   onChange?.(selectedValue);
    //   setIsOpen(false);
    //   setSearchTerm("");
    // };

    const handleClearSearch = () => {
      setSearchTerm("");
    };

    // const filteredOptions = useMemo(
    //   () =>
    //     options.filter((option) =>
    //       (option.label ?? "")
    //         .toString()
    //         .toLowerCase()
    //         .includes(searchTerm.toLowerCase())
    //     ),
    //   [options, searchTerm]
    // );

    const selected = useMemo(
      () => options.find((opt) => opt.value === value),
      [options, value]
    );

    const [buttonRef, setButtonRef] = useState<HTMLDivElement | null>(null);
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

    // const Row = (
    //   {
    //     index,
    //     style,
    //   }: {
    //     index: number;
    //     style: React.CSSProperties;
    //   },
    //   list: OptionSelect[]
    // ) => {
    //   const option = list[index] as OptionSelect;
    //   if (!option) return null;
    //   return (
    //     <li
    //       style={style}
    //       key={option.value + option.label + index}
    //       className={classNames(
    //         "flex items-center cursor-pointer text-neutral hover:bg-neutral-gray3 w-full",
    //         "space-x-2 cursor-pointer",
    //         "min-h-fit",
    //         {
    //           "bg-neutral-gray3": value === option.value,
    //           "px-4 py-2.5": !option.icon,
    //           "px-3 py-[5px]": option.icon,
    //         }
    //       )}
    //       onClick={() => handleSelect(option.value)}
    //     >
    //       <div className="flex gap-1 justify-between items-center w-full">
    //         <div className="flex gap-3 items-center overflow-hidden">
    //           {option.icon}
    //           <span className="truncate text-base" title={option.label}>
    //             {option.label}
    //           </span>
    //         </div>
    //         {option.code && <div className="text-gray-500">{option.code}</div>}
    //       </div>
    //       {value === option.value && <CheckIcon className="shrink-0" />}
    //     </li>
    //   );
    // };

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
        <div
          className={classNames(
            "relative",
            {
              "opacity-50 cursor-not-allowed": disabled,
              "border-error!": !!error,
            },
            "focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0",
            "border border-neutral-gray5 focus:border-primary",
            "grid grid-cols-1 w-full",
            className
          )}
          ref={selectRef}
        >
          {/* <AppInput
            ref={setButtonRef}
            required
            variant="outlined"
            value={selected?.label || ""}
            onMouseDown={(e) => e.preventDefault()}
            style={{
              caretColor: "transparent",
            }}
            renderSuffixInput={
              <CaretDownIcon
                onClick={() => {
                  buttonRef?.focus();
                  const event = new Event("click", { bubbles: true });
                  buttonRef?.dispatchEvent(event);
                }}
                onMouseDown={(e: React.MouseEvent<SVGElement, MouseEvent>) => {
                  e.preventDefault();
                  buttonRef?.focus();
                }}
                className={`transform transition-all duration-200 cursor-pointer ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            }
            placeholder={placeholder}
            classNameInput={`select-none ${classNameInput}`}
            error={error}
            onClick={() => !disabled && setIsOpen(!isOpen)}
          /> */}
          <div
            ref={setButtonRef}
            className={classNames(
              "flex items-center w-full p-[9px] border-0 rounded-xl text-base placeholder-text-text-disable focus:ring-0",
              "row-start-1 col-start-1",
              "",
              {
                "border-text-primary": isOpen,
                "border-text-tertiary": !isOpen,
              }
            )}
            onClick={() => !disabled && setIsOpen(!isOpen)}
          >
            <div>
              {value && value.length > 0 ? (
                <div className="flex flex-wrap gap-3 text-lg">
                  <span>{selected?.icon}</span>
                  <span>{selected?.label || ""}</span>
                </div>
              ) : (
                <div className="text-neutral-gray4 leading-[30px] text-lg">
                  {placeholder}
                </div>
              )}
            </div>
          </div>
          <span className="row-start-1 col-start-1 pr-3.5 py-1.5 justify-self-end self-center">
            <CaretDown20Icon
              onClick={() => !disabled && setIsOpen(!isOpen)}
              className={`transform transition-all duration-200 cursor-pointer ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
          {isOpen && !disabled && (
            <ul
              ref={setPopperRef}
              style={styles.popper}
              {...attributes.popper}
              className={classNames(
                "absolute z-10 w-full min-w-[150px] overflow-auto flex flex-col gap-1 shadow-sm custom-scrollbar",
                "border border-neutral-gray5",
                "bg-white",
                {
                  "pt-0": enableSearch,
                }
              )}
            >
              {enableSearch && (
                <div className="sticky top-0 flex items-center bg-white">
                  <AppInput
                    placeholder={placeholderSearch}
                    variant="outlined"
                    classNameInput="rounded-xs focus:border-neutral-gray5!"
                    className="px-3 pt-3"
                    renderPrefixInput={<SearchIcon />}
                    renderSuffixInput={
                      searchTerm ? (
                        <Close1Icon
                          className="cursor-pointer"
                          onClick={handleClearSearch}
                        />
                      ) : null
                    }
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value.trimStart())}
                  />
                </div>
              )}

              {/* {filteredOptions.length > 0 ? (
                <List
                  width={100}
                  height={256}
                  className="min-w-full scroll-box"
                  itemCount={filteredOptions.length}
                  itemSize={34}
                >
                  {(data) => Row(data, filteredOptions)}
                </List>
              ) : (
                <li
                  className={classNames(
                    "flex items-center cursor-pointer text-neutral w-full",
                    "space-x-2 px-3 py-[5px]"
                  )}
                >
                  <div className="flex gap-1 justify-between items-center w-full">
                    <div className="flex gap-3 items-center overflow-hidden">
                      <span className="truncate text-base">{textNoData}</span>
                    </div>
                  </div>
                </li>
              )} */}
            </ul>
          )}
        </div>
      </div>
    );
  }
);

export default AppSelectFlag;
