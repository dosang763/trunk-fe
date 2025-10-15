"use client";

import { forwardRef, useRef, useState } from "react";
import AppInput, { AppInputProps } from "../AppInput";
import classNames from "classnames";
import { mergeRef } from "../../../utils/mergeRef";
import EyeIconClose from "@/components/icons/EyeIconClose";
import EyeIconOpen from "@/components/icons/EyeIconOpen";

export type InputVariant = "contained" | "outlined";

export type AppInputPasswordProps = AppInputProps;

const AppInputPassword = forwardRef<HTMLInputElement, AppInputPasswordProps>(
  function AppInputPassword(props, ref) {
    const innerRef = useRef<HTMLInputElement>(null);
    const baseRef = mergeRef(ref, innerRef);

    const [showPassword, setShowPassword] = useState(false);

    return (
      <AppInput
        ref={baseRef}
        type={showPassword ? "text" : "password"}
        renderSuffixInput={
          <span
            onClick={() => {
              innerRef.current?.blur();
              setShowPassword((state) => !state);
            }}
            className="cursor-pointer"
          >
            {showPassword ? (
              <EyeIconOpen className="text-secondary dark:text-neutral-gray8" />
            ) : (
              <EyeIconClose className="text-secondary dark:text-neutral-gray8" />
            )}
          </span>
        }
        {...props}
        classNameInput={classNames(props.classNameInput, "pr-10")}
      />
    );
  }
);

export default AppInputPassword;
