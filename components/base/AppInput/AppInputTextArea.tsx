import classNames from "classnames";
import _ from "lodash";
import React, { forwardRef } from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

interface AppInputTextAreaProps {
  label?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  error?:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>
    | undefined;
  maxLength?: number;
  height?: string;
  disabled?: boolean;
  className?: string;
  classNameLabel?: string;
  required?: boolean;
  hintMessage?: string;
}

const AppInputTextArea = forwardRef<HTMLTextAreaElement, AppInputTextAreaProps>(
  function AppInputTextArea(
    {
      label,
      value,
      onChange,
      placeholder,
      error,
      maxLength,
      disabled,
      className,
      classNameLabel,
      required,
      height = "h-[172px]",
      hintMessage,
      ...rest
    },
    ref
  ) {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      const trimmedValue = newValue.trimStart();

      const e1 = _.clone(e);

      if (onChange) {
        e1.target.value = trimmedValue;
        onChange(e1);
      }
    };

    return (
      <div className={`w-full flex flex-col rounded-[5px] ${className}`}>
        {label && (
          <label
            htmlFor={`textarea-${label}`}
            className={`text-sm leading-[18px] mb-2 normal-case text-neutral font-semibold -tracking-wide dark:text-primary2 ${classNameLabel}`}
          >
            {label} {required && <span className="text-error">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={`textarea-${label}`}
          name={`textarea-${label}`}
          {...(value !== undefined ? { value } : {})}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={classNames(
            "w-full px-4 py-2",
            `border border-secondary1 rounded-[inherit] text-btn-base font-normal placeholder:text-secondary/60 dark:placeholder:text-secondary/60 focus:ring-0`,
            "dark:text-primary2",
            height,
            {
              "border-error!": error,
              "border-neutral-gray8/30 focus:border-primary2 dark:border-neutral-gray5":
                !error,
            }
          )}
          {...rest}
        />
        {typeof error === "string" ? (
          <p className="text-base mt-2 text-error ">{error}</p>
        ) : hintMessage ? (
          <p className="text-base mt-2 text-secondary/60 dark:text-secondary/60 font-normal">
            {hintMessage}
          </p>
        ) : null}
      </div>
    );
  }
);

export default AppInputTextArea;
