"use client";

// import CloseIcon from "@repo/assets/icons/Close.svg";
// import CaretDown20Icon from "@repo/assets/icons/CaretDown20.svg";
// import CheckVectorIcon from "@repo/assets/icons/CheckVector.svg";

import classNames from "classnames";
import {
  forwardRef,
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

export interface OptionSelectMulti {
  value?: string;
  label?: string | React.ReactNode;
  group?: string | React.ReactNode;
  trans?: string;
}

export interface AppMultiSelectProps {
  id?: string;
  label?: React.ReactNode;
  options: OptionSelectMulti[];
  value?: string[];
  onChange?: (_value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>
    | undefined;
  enableSearch?: boolean;
  required?: boolean;
  classNameLabel?: string;
}

const AppMultiSelect = forwardRef<HTMLDivElement, AppMultiSelectProps>(
  function AppMultiSelect(
    {
      id = "",
      label,
      options,
      value = [],
      onChange,
      placeholder = "Select options",
      disabled = false,
      className = "",
      error,
      enableSearch = false,
      required,
      classNameLabel,
    },
    ref
  ) {
    const [isOpen, setIsOpen] = useState(false);
    const [dropUp, setDropUp] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const selectRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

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

    useEffect(() => {
      if (isOpen && selectRef.current && dropdownRef.current) {
        const rect = selectRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const dropdownHeight = dropdownRef.current.offsetHeight;
        setDropUp(spaceBelow < dropdownHeight + 20);
      }
    }, [isOpen]);

    const handleSelect = useCallback(
      (selectedValue: string) => {
        console.log("acc");

        if (value.includes(selectedValue)) {
          onChange?.(value.filter((v) => v !== selectedValue));
        } else {
          onChange?.([...value, selectedValue]);
        }
      },
      [onChange, value]
    );

    const handleRemoveSelected = (selectedValue: string) => {
      if (value) onChange?.(value?.filter((v) => v !== selectedValue));
    };

    const handleClearSearch = () => {
      setSearchTerm("");
    };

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

    return (
      <div className="w-full flex flex-col bg-white" ref={ref} id={id}>
        {label && (
          <label
            className={`text-base uppercase text-neutral font-extrabold ${classNameLabel}`}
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
          <div
            className={classNames(
              "flex items-center w-full pl-4 pr-[50px] py-1.5 border-0 rounded-xl text-base placeholder-text-text-disable focus:ring-0",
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
                <div className="flex flex-wrap gap-2.5">
                  {value?.map((selectedValue) => {
                    const selectedOption = options.find(
                      (opt) => opt.value === selectedValue
                    );
                    return (
                      selectedOption && (
                        <span
                          key={selectedOption.value}
                          className="flex items-center gap-2 px-2.5 py-[3px] bg-neutral-gray3 border border-neutral-gray5 rounded-sm"
                        >
                          {selectedOption.label}
                          {!disabled && (
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveSelected(
                                  selectedOption?.value || ""
                                );
                              }}
                            >
                              {/* <CloseIcon className="cursor-pointer" /> */}
                            </div>
                          )}
                        </span>
                      )
                    );
                  })}
                </div>
              ) : (
                <div className="text-neutral-gray4 leading-[30px] text-lg">
                  {placeholder}
                </div>
              )}
            </div>
          </div>
          <span className="row-start-1 col-start-1 pr-3.5 py-1.5 justify-self-end self-center">
            {/* <CaretDown20Icon
              onClick={() => !disabled && setIsOpen(!isOpen)}
              className={`transform transition-all duration-200 cursor-pointer ${
                isOpen ? "rotate-180" : ""
              }`}
            /> */}
          </span>

          {isOpen && !disabled && (
            <div
              ref={dropdownRef}
              className={classNames(
                "absolute z-10 w-full min-w-[150px] max-h-64 overflow-auto flex flex-col gap-1 shadow-sm custom-scrollbar",
                "border border-neutral-gray5",
                "bg-white",
                {
                  "pt-0": enableSearch,
                  "bottom-full mb-2": dropUp,
                  "top-full mt-2": !dropUp,
                }
              )}
            >
              {enableSearch && (
                <div className="sticky top-0 flex items-center bg-white pt-2">
                  2
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-8 py-2 border border-neutral-gray rounded-md outline-none focus:ring-0"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value.trimStart())}
                  />
                  {searchTerm && (
                    <button
                      onClick={handleClearSearch}
                      className="absolute right-3 text-gray-400 hover:text-gray-600"
                    >
                      3
                    </button>
                  )}
                </div>
              )}

              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <Fragment key={index + id + option.label}>
                    {option.group ? (
                      <div className="text-lg font-extrabold tracking-[1.6px] uppercase py-2.5 px-4">
                        {option.group}
                      </div>
                    ) : (
                      <label
                        key={index}
                        className={classNames(
                          "px-4 py-1.5 flex gap-2 items-center cursor-pointer text-neutral hover:bg-neutral-gray3 w-full",
                          "flex items-center space-x-2 cursor-pointer",
                          {
                            "bg-neutral-gray3":
                              !!option?.value && value.includes(option?.value),
                          }
                        )}
                      >
                        <div className="relative">
                          <input
                            id={`checkbox-item-${option.value}`}
                            type="checkbox"
                            className="peer hidden"
                            checked={
                              !!option.value && value.includes(option.value)
                            }
                            onChange={() => {
                              if (option.value) {
                                handleSelect(option.value);
                              }
                            }}
                          />
                          <div className="w-5 h-5 rounded-xs border border-gray-300 flex items-center justify-center peer-checked:bg-secondary peer-checked:border-secondary" />
                          {/* <CheckVectorIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100" /> */}
                        </div>
                        <span>{option.label}</span>
                      </label>
                    )}
                  </Fragment>
                ))
              ) : (
                <li className="px-3 py-2 text-base text-gray-500">No data</li>
              )}
            </div>
          )}
        </div>
        {typeof error === "string" && (
          <p className="text-base text-error">{error}</p>
        )}
      </div>
    );
  }
);

export default AppMultiSelect;
