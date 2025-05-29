import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/dist/query";
import classNames from "classnames";
import router from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import methods from "validator";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { TObject, TRule } from "../classes/Validator";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useValidator } from "../hooks/useValidator";
import authApi from "../services/query/endpoints/auth";
import { matchPassword, securityPassword } from "../utils/rulesValidation";
import { Button } from "./bases/Button";
import { Input } from "./bases/Input";
import SocialLogin from "./commons/SocialLogin";
import CloseEyeIcon from "./icons/CloseEyeIcon";
import EyeIcon from "./icons/EyeIcon";
import { TermsAgreement } from "./TermsAgreement";
import TitleForm from "./TitleForm";
import { modalSliceActions } from "../features/modal/modal";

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

  const handleOnSignUpBtnClicked = useCallback(async () => {
    validator.validate({
      email: authState.email?.trim() || "",
      password,
      confirmPassword,
    });

    if (!validator.valid) {
      setErrors(validator.errors);
      return;
    }
    register({
      email: authState.email?.trim() || "",
      password: password,
      ref: refStorage ? refStorage : "",
      passwordConfirmation: confirmPassword,
    });
  }, [
    authState.email,
    confirmPassword,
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
      <div className="flex flex-col mb-5 last:mb-0">
        <div className="mb-2 leading-5 last:mb-0">
          <label className="text-h9 text-Label-Primary dark:text-Dark-Label-Primary">
            {lang["auth/email-address"]}
          </label>
          <span className="text-Primary-Primary">*</span>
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
          {registerResult.error && (<label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {getMsgFromError(registerResult.error)}
          </label>
          )}

          {errors.emailNotMatch && (
            <div
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5"
              onClick={handleOnEmailErrorBtnClicked}
            ></div>
          )}
        </div>

        {errors.validEmail && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {errors.validEmail}
          </label>
        )}
        {(errors.requireEmail || errors.emailNotMatch) && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {errors.requireEmail || errors.emailNotMatch}
          </label>
        )}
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
      <div className="flex flex-col mb-5 last:mb-0">
        <div className="mb-2 leading-5 last:mb-0">
          <label className="text-h9 text-Label-Primary dark:text-Dark-Label-Primary">
            {lang["auth/password"]}
          </label>
          <span className="text-Primary-Primary">*</span>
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
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3"
            >
              <CloseEyeIcon className="fill-Inputs-Placeholder-Text dark:fill-Dark-Inputs-Placeholder-Text" />
            </div>
          ) : (
            <div
              onClick={handleOnPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon className="fill-Inputs-Placeholder-Text dark:fill-Dark-Inputs-Placeholder-Text" />
            </div>
          )}
        </div>

        {errors.requirePassword && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {errors.requirePassword}
          </label>
        )}
        {errors.securityPassword && !errors.requirePassword && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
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
      <div className="flex flex-col mb-5 last:mb-0">
        <div className="mb-2 leading-5 last:mb-0">
          <label className="text-h9 text-Label-Primary dark:text-Dark-Label-Primary">
            {lang["auth/confirm-password"]}
          </label>
          <span className="text-Primary-Primary">*</span>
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
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3"
            >
              <CloseEyeIcon className="fill-Inputs-Placeholder-Text dark:fill-Dark-Inputs-Placeholder-Text" />
            </div>
          ) : (
            <div
              onClick={handleOnConfirmPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon className="fill-Inputs-Placeholder-Text dark:fill-Dark-Inputs-Placeholder-Text" />
            </div>
          )}
        </div>
        {errors.requireConfirmPassword && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {errors.requireConfirmPassword}
          </label>
        )}
        {errors.confirmPasswordNotMatch && !errors.requireConfirmPassword && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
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

  const handleOpenLoginModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/login",
      }),
    );
  }, [dispatch, router]);

  return (
    <>
      <div className={classNames("login-form max-w-full pt-[50px] pb-[20px] m-auto")}>
        <div className="max-w-[400px] w-full m-auto flex flex-col gap-[50px]">
          <div className="title-huge text-Label-Primary dark:text-Dark-Label-Primary text-center">Register with your SNS</div>
          <SocialLogin />

          <div className="flex flex-col justify-start items-stretch">
            <TitleForm title="Sing Up with email" />

            {renderEmailInput()}
            {renderPasswordInput()}
            {renderConfirmPasswordInput()}
            <label className="text-State-Error">
              {checked.error && "Please check this box to continue"}
            </label>
            <Button
              type="button"
              className="contained-primary btn-lg w-full font-medium mt-[30px]"
              onClick={handleOnSignUpBtnClicked}
              disabled={registerResult.isLoading}
            >
              Create Account
            </Button>

            <div className="flex justify-between mt-5 mb-[15px]">
              <div className="text-Label-Secondary dark:text-Dark-Label-Secondary title-small-b leading-5">
                Are you a Member?
                <div className="ml-1 inline-block cursor-pointer select-none title-small-b text-State-Positive underline" onClick={handleOpenLoginModal}>
                  Log In Now
                </div>
              </div>
            </div>
            <TermsAgreement />
          </div>
        </div>
      </div>
    </>
  );
};
