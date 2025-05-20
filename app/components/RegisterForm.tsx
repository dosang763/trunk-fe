import classNames from "classnames";
import Head from "next/head";
import Link from "next/link";
import router from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import methods from "validator";
import { TObject, TRule } from "../classes/Validator";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useValidator } from "../hooks/useValidator";
import authApi from "../services/query/endpoints/auth";
import { Button } from "./bases/Button";
import { Input } from "./bases/Input";
import SocialLogin from "./commons/SocialLogin";
import CloseEyeIcon from "./icons/CloseEyeIcon";
import EyeIcon from "./icons/EyeIcon";
import HalfArrowLeftIcon from "./icons/HalfArrowLeftIcon";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { FetchBaseQueryError } from "@reduxjs/toolkit/dist/query";
import { SerializedError } from "@reduxjs/toolkit";
import { matchPassword, securityPassword } from "../utils/rulesValidation";

const validEmail = (value: string) => {
  if (value !== "") return methods.isEmail(value, { ignore_max_length: true });
  return true;
};

const rules: TRule[] = [
  {
    field: "email",
    type: "requireEmail",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
  {
    field: "email",
    type: "validEmail",
    method: validEmail,
    when: true,
    message: "Please enter a valid email address",
  },
  {
    field: "password",
    type: "requirePassword",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
  {
    field: "password",
    type: "securityPassword",
    method: securityPassword,
    when: false,
    message: "The password does not meet the requirements",
  },
  {
    field: "confirmPassword",
    type: "requireConfirmPassword",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
  {
    field: "confirmPassword",
    type: "confirmPasswordNotMatch",
    method: matchPassword,
    when: true,
    args: ["password"],
    message: "Passwords do not match",
  },
];

export const RegisterForm = (): React.ReactElement => {
  const { lang } = useContext(AppContext).state;

  const validator = useValidator(rules);

  const [register, registerResult] = authApi.useRegisterMutation();
  // const [checkRegisteredToomic] = authToomicApi.useLazyCheckToomicEmailRegisteredQuery();

  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const { bRegistering } = useAppSelector((state) => state.register);
  const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);

  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [checked, setChecked] = useState<{ value: boolean; error: boolean }>({
    value: false,
    error: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [hidePasswordRule, setHidePasswordRule] = useState(true);
  const [errors, setErrors] = useState<TObject>({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleOnEmailErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireEmail"];
    delete e["validEmail"];
    delete e["emailNotMatch"];
    delete e["notRegisteredEmail"];
    setErrors(e);
    dispatch(authActions.setEmail(undefined));
  }, [dispatch, errors]);

  const handleOnPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requirePassword"];
    delete e["securityPassword"];
    delete e["confirmPasswordNotMatch"];
    setErrors(e);
    setPassword("");
  }, [errors]);

  const handleOnConfirmPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireConfirmPassword"];
    delete e["confirmPasswordNotMatch"];
    setErrors(e);
    setConfirmPassword("");
  }, [errors]);

  const handleOnTestCheckBoxClicked = useCallback(() => {
    setChecked((pre) => ({
      value: !pre.value,
      error: !!pre.value,
    }));
  }, []);

  const handleOnChangeEmail: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      if (value.length > 100) return;
      handleOnEmailErrorBtnClicked();
      registerResult.error = undefined;
      dispatch(authActions.setEmail(value));
    },
    [dispatch, handleOnEmailErrorBtnClicked, registerResult],
  );

  const handleOnChangePassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnPasswordErrorBtnClicked();
      setPassword(event.target.value);
    },
    [handleOnPasswordErrorBtnClicked],
  );
  const handleOnChangeConfirmPassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnConfirmPasswordErrorBtnClicked();
      setConfirmPassword(event.target.value);
    },
    [handleOnConfirmPasswordErrorBtnClicked],
  );

  const handleOnTermsBtnClicked = useCallback(() => {
    return;
  }, []);

  const handleOnSignUpBtnClicked = useCallback(async () => {
    validator.validate({
      email: authState.email?.trim() || "",
      password,
      confirmPassword,
    });

    // if (!checked.value) {
    //     setChecked((pre) => {
    //         return {
    //             ...pre,
    //             error: true,
    //         };
    //     });
    // }

    if (!validator.valid) {
      setErrors(validator.errors);
      return;
    }

    // const res = await checkRegisteredToomic({
    //     user_email: authState.email?.trim() || "",
    // });

    // if (res?.data?.result === "OK") {
    // checked.value &&
    register({
      email: authState.email?.trim() || "",
      password: password,
      ref: refStorage ? refStorage : "",
      passwordConfirmation: confirmPassword,
    });
    // } else {
    //     dispatch(modalSliceActions.addToQueue({ type: "popup/unregistered-email" }));
    // }
  }, [
    authState.email,
    // checkRegisteredToomic,
    // checked.value,
    confirmPassword,
    // dispatch,
    password,
    register,
    validator,
    refStorage,
  ]);

  const handleOnPasswordTypeBtnClicked = useCallback(() => {
    setShowPassword(!showPassword);
  }, [showPassword]);

  const handleOnConfirmPasswordTypeBtnClicked = useCallback(() => {
    setShowConfirmPassword(!showConfirmPassword);
  }, [showConfirmPassword]);

  const handleTogglePasswordRule = useCallback(() => {
    setHidePasswordRule(!hidePasswordRule);
  }, [hidePasswordRule]);

  const getMsgFromError = useCallback(
    (error: FetchBaseQueryError | SerializedError | undefined): string | undefined => {
      if (!error) return undefined;
      const errorMsg = error as Record<string, { message: string }>;
      return errorMsg.data.message[0];
    },
    [],
  );

  useEffect(() => {
    if (registerResult.isSuccess) {
      router.push("/");
    }
  }, [bRegistering, dispatch, authState.email, registerResult.isSuccess]);

  const renderEmailInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div className="mb-2 last:mb-0">
          <label className="leading-5 text-black/70 dark:text-white/70">
            {lang["auth/email-address"]}
          </label>
          <span className="text-red-500 mb-5">*</span>
        </div>
        <div className="relative">
          <Input
            name="email"
            placeholder="Enter email address"
            className={classNames(
              "input-md placeholder:text-black/30 w-full",
              "w-full pr-10",
              errors.requireEmail || errors.validEmail ? "input-error" : "input-border",
            )}
            maxLength={100}
            autoComplete="off"
            value={authState.email || ""}
            onChange={handleOnChangeEmail}
          />
          {registerResult.error && (
            <label className="text-h9 leading-[18px] text-[#D72E33] pt-1">
              {getMsgFromError(registerResult.error)}
            </label>
          )}

          {errors.emailNotMatch && (
            <div
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5"
              onClick={handleOnEmailErrorBtnClicked}
            ></div>
          )}
          {errors.validEmail && (
            <label className="text-[14px] leading-[18px] text-[#D72E33] pt-1">
              {errors.validEmail}
            </label>
          )}
        </div>
        <label className="text-[#D72E33] text-h9">
          {errors.requireEmail || errors.emailNotMatch}
        </label>
      </div>
    );
  }, [
    authState.email,
    errors.emailNotMatch,
    errors.requireEmail,
    errors.validEmail,
    handleOnChangeEmail,
    handleOnEmailErrorBtnClicked,
    lang,
    registerResult.error,
  ]);

  const renderPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div className="mb-2 last:mb-0">
          <label className="leading-5 text-black/70 dark:text-white/70">
            {lang["auth/password"]}
          </label>
          <span className="text-red-500 mb-5">*</span>
        </div>
        <div className="relative">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={classNames(
              "input-md placeholder:text-black/30 w-full",
              "w-full pr-10",
              showPassword ? "font-primary" : "font-primary",
              errors.requirePassword || errors.securityPassword
                ? "input-error pr-20"
                : "input-border",
            )}
            maxLength={30}
            autoComplete="off"
            value={password}
            onChange={handleOnChangePassword}
          />

          {!showPassword ? (
            <div
              onClick={handleOnPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3 opacity-50"
            >
              <CloseEyeIcon />
            </div>
          ) : (
            <div
              onClick={handleOnPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon />
            </div>
          )}
        </div>
        {errors.requirePassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] h-[18px] mt-1">
            {errors.requirePassword}
          </label>
        )}
        {errors.securityPassword && !errors.requirePassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mb-2 h-[18px] mt-1">
            {errors.securityPassword}
          </label>
        )}
      </div>
    );
  }, [
    errors.requirePassword,
    errors.securityPassword,
    handleOnChangePassword,
    handleOnPasswordTypeBtnClicked,
    lang,
    password,
    showPassword,
  ]);

  const renderConfirmPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div className="mb-2 last:mb-0">
          <label className="leading-5 text-black/70 dark:text-white/70">
            {lang["auth/confirm-password"]}
          </label>
          <span className="text-red-500 mb-5">*</span>
        </div>
        <div className="relative">
          <Input
            name="password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Enter password"
            className={classNames(
              "input-md w-full mt-1 placeholder:text-[#171717]/30 pr-10",
              "w-full pr-10",
              showConfirmPassword ? "font-primary" : "font-primary",
              errors.requireConfirmPassword || errors.confirmPasswordNotMatch
                ? "input-error pr-20"
                : "input-border",
            )}
            maxLength={30}
            autoComplete="off"
            value={confirmPassword}
            onChange={handleOnChangeConfirmPassword}
            onEnter={handleOnSignUpBtnClicked}
          />

          {!showConfirmPassword ? (
            <div
              onClick={handleOnConfirmPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3 opacity-50"
            >
              <CloseEyeIcon />
            </div>
          ) : (
            <div
              onClick={handleOnConfirmPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon />
            </div>
          )}
        </div>
        {errors.requireConfirmPassword && (
          <label className="text-[14px] leading-[18px] text-[#D72E33] mt-1 h-[18px]">
            {errors.requireConfirmPassword}
          </label>
        )}
        {errors.confirmPasswordNotMatch && !errors.requireConfirmPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] h-[18px] mt-1">
            {errors.confirmPasswordNotMatch}
          </label>
        )}
      </div>
    );
  }, [
    confirmPassword,
    errors.confirmPasswordNotMatch,
    errors.requireConfirmPassword,
    handleOnChangeConfirmPassword,
    handleOnConfirmPasswordTypeBtnClicked,
    handleOnSignUpBtnClicked,
    lang,
    showConfirmPassword,
  ]);

  const renderPasswordRules = useCallback(() => {
    return (
      <div className="flex flex-col mt-5 bg-[#171717]/[0.07] dark:bg-[#272829] rounded-lg p-4">
        <div
          className={classNames(
            "text-[14px] leading-5 font-semibold w-full flex flex-rows items-center justify-start gap-4",
            "cursor-pointer",
          )}
          onClick={handleTogglePasswordRule}
        >
          <label className="text-[14px] leading-5 text-black/70 dark:text-white/70 cursor-pointer">
            {lang["auth/view-password-rule"]}
          </label>
          <button type="button" className="w-3">
            <HalfArrowLeftIcon
              className={classNames(
                "transition-all duration-500 dark:fill-icon/70",
                hidePasswordRule ? "rotate-180" : "rotate-[270deg]",
              )}
            />
          </button>
        </div>
        <div
          className={classNames(
            "text-[14px] leading-5 text-[#171717]/80 transition-all duration-500 overflow-hidden",
            hidePasswordRule ? "h-0 pt-0" : "h-25 pt-4",
          )}
        >
          <ul className="ml-5 pl-1 dark:text-white/70">
            <li className="list-disc">{lang["rule/pass-must-be"]}</li>
            <li className="list-disc">{lang["rule/pass-must-contain"]}</li>
            <li className="list-disc">{lang["rule/pass-more-digits"]}</li>
            <li className="list-disc">
              {lang["rule/pass-special"]} (!, @, #, $, %, ^, &, *, (, ))
            </li>
          </ul>
        </div>
      </div>
    );
  }, [handleTogglePasswordRule, hidePasswordRule, lang]);

  return (
    <>
      <Head>
        <title>{lang["auth/register"]} - TOO3</title>
      </Head>
      <div className="flex flex-col w-full px-6 lg:px-0 lg:w-[368px] justify-start items-stretch gap-4">
        <h1 className="font-bold text-h2 text-main">{lang["auth/sign-up-for-site"]}</h1>
        <div className="text-black/50 dark:text-white/50">{lang["auth/please-enter-details"]}</div>
        {renderEmailInput()}
        {renderPasswordInput()}
        {renderConfirmPasswordInput()}
        {renderPasswordRules()}
        {/* <div className="flex" onClick={handleOnTermsBtnClicked}>
                    <CheckBox
                        checked={checked.value}
                        onClick={handleOnTestCheckBoxClicked}
                    ></CheckBox>
                    <div className="ml-2 text-black/50 dark:text-white/50">
                        {lang["rule/i-agree"]}
                        <Link href="/terms-of-service">
                            <a target="_blank" className="cursor-pointer text-secondary-3 ml-1 tar">
                                {lang["rule/terms-of-service"]}
                            </a>
                        </Link>
                        ,
                        <Link href="/privacy-policy">
                            <a target="_blank" className="cursor-pointer text-secondary-3 ml-1 tar">
                                {lang["rule/privacy"]}
                            </a>
                        </Link>
                    </div>
                </div> */}
        <label className="text-[#D72E33] h-[18px] mt-1">
          {checked.error && "Please check this box to continue"}
        </label>
        <Button
          type="button"
          className="btn-lg contained-primary"
          onClick={handleOnSignUpBtnClicked}
          disabled={registerResult.isLoading}
        >
          {lang["button/sign-up"]}
        </Button>
        <div className="text-black/50 dark:text-[#898989]">
          {lang["auth/already-have-an-account"]}{" "}
          <Link href="/login">
            <a className="inline-block cursor-pointer select-none text-secondary-3">
              {lang["button/log-in"]}
            </a>
          </Link>{" "}
        </div>
        <SocialLogin title={lang["register/title"]} />
      </div>
    </>
  );
};
