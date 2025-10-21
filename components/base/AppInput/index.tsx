"use client";

import _ from "lodash";
import React, { forwardRef, InputHTMLAttributes, useRef } from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";
import classNames from "classnames";
import { mergeRef } from "@/utils/mergeRef";

export type InputVariant = "contained" | "outlined" | "text" | "outlinedQA";

export interface AppInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode | string;
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  error?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>
    | undefined;
  maxLength?: number;
  disabled?: boolean;
  className?: string;
  classNameLabel?: string;
  classNameRoot?: string;
  classNameInput?: string;
  classNamePrefixInput?: string;
  renderPrefixInput?: React.ReactNode;
  renderSuffixInput?: React.ReactNode;
  bgColor?: string;
  name?: string;
  autoComplete?: string;

  variant?: InputVariant;
  hintMessage?: React.ReactNode | string;
}

const AppInput = forwardRef<HTMLInputElement, AppInputProps>(function AppInput(
  {
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    maxLength,
    error,
    disabled,
    className,
    classNameRoot = "",
    classNameLabel,
    classNameInput,
    classNamePrefixInput,
    renderPrefixInput,
    renderSuffixInput,
    bgColor = "white",
    name,
    variant = "contained",

    required,
    hintMessage,
    ...rest
  },
  ref
) {
  const genId = Math.random();
  const innerRef = useRef<HTMLInputElement>(null);

  const baseRef = mergeRef(ref, innerRef);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    const trimmedValue = newValue.trimStart();
    const e1 = _.clone(e);

    if (onChange) {
      e1.target.value = trimmedValue;
      onChange(e1);
    }
  };

  const inputClasses: {
    [key in InputVariant]: string;
  } = {
    contained:
      "focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 border-transparent focus:border-transparent",
    outlined:
      "focus:outline-none outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 dark:placeholder:text-neutral-gray8/60 dark:border-neutral-gray8/30",
    text: "focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus:border-transparent",
    outlinedQA:
      "focus:outline-none outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 dark:border-neutral-gray8/30",
  };

  return (
    <div className={`flex flex-col ${classNameRoot}`}>
      {label && (
        <label
          htmlFor={`${name}${genId}`}
          className={classNames(
            "text-btn-sm font-semibold mb-2 leading-5 normal-case -tracking-wide",
            {
              "text-primary2 dark:text-white": variant !== "outlinedQA",
              "text-primary2": variant === "outlinedQA",
            },
            classNameLabel
          )}
        >
          {label} {required && <span className="text-error">*</span>}
        </label>
      )}
      <span
        className={classNames(
          "relative grid grid-cols-1 rounded-[5px] border",
          bgColor,
          {
            "border-transparent":
              ((variant === "contained" || variant === "text") && !error) ||
              disabled,
            "border-secondary/30 dark:border-neutral-gray8/30 focus-within:border-primary2 dark:focus-within:border-white":
              variant === "outlined" && !error,
            "border-secondary/30 focus-within:border-primary2":
              variant === "outlinedQA" && !error,
            "text-text-primary border-error focus:border-error": error,
          },
          className
        )}
      >
        {renderPrefixInput && (
          <span
            className={classNames(
              "absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none",
              classNamePrefixInput
            )}
          >
            {renderPrefixInput}
          </span>
        )}
        <input
          ref={baseRef}
          id={`${name}${genId}`}
          name={name}
          type={type}
          value={value}
          maxLength={maxLength}
          onChange={handleChange}
          disabled={disabled}
          autoComplete={rest.autoComplete || "off"}
          placeholder={placeholder}
          className={classNames(
            "row-start-1 col-start-1",
            `w-full px-4 py-2.5 rounded-[inherit] text-base lg:text-sm leading-5 font-medium ${bgColor} 
              placeholder:text-secondary/60`,
            {
              "dark:text-white": variant !== "outlinedQA",
              "dark:text-primary2": variant === "outlinedQA",
            },
            inputClasses[variant],
            {
              // "text-text-primary border-error focus:border-error": error,
              "text-disabled bg-disabled/12": disabled,
              "ps-10": renderPrefixInput,
              "pr-10": renderSuffixInput,
            },
            classNameInput
          )}
          // required={required}
          {...rest}
        />
        {renderSuffixInput && (
          <span className="row-start-1 col-start-1 justify-self-end self-center pr-4">
            {renderSuffixInput}
          </span>
        )}
      </span>
      {typeof hintMessage === "string" ? (
        <span className="mt-2 text-tiny text-secondary/60">{hintMessage}</span>
      ) : (
        hintMessage
      )}
      {typeof error === "string" && (
        <span className="mt-2 text-btn-sm text-error">{error}</span>
      )}
    </div>
  );
});

export default AppInput;
