"use client";

import { forwardRef, useRef, useState } from "react";
import EyesClosedIcon from "@/public/icons/eye-closed.svg";
import AppInput, { AppInputProps } from "../AppInput";
import classNames from "classnames";
import { mergeRef } from "../../../utils/mergeRef";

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
              <img src="/icons/eye-open.png" alt="" />
            ) : (
              <EyesClosedIcon />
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
