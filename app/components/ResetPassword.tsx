import classNames from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { TObject } from "../classes/Validator";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useValidator } from "../hooks/useValidator";
import authApi from "../services/query/endpoints/auth";
import { useRules } from "../utils/rulesValidation";
import { Button } from "./bases/Button";
import { Input } from "./bases/Input";
import CloseEyeIcon from "./icons/CloseEyeIcon";
import EyeIcon from "./icons/EyeIcon";
import HalfArrowLeftIcon from "./icons/HalfArrowLeftIcon";
import LoadingIcon from "./icons/LoadingIcon";
import LoginDecorator from "./LoginDecorator";
import ResetPasswordTokenAnnouncement from "./ResetPasswordTokenAnnouncement";

type Props = {
  token: string | string[] | undefined;
};

const ResetPassword = (props: Props) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const rfForm = useRef<HTMLFormElement>(null);
  const { lang } = useContext(AppContext).state;
  const { rules } = useRules();

  const validator = useValidator(rules);
  const [resetPassword, { isError, isSuccess }] = authApi.useResetPasswordMutation();

  const { bLoadingResetPassword } = useAppSelector((state) => state.auth);

  const [handleCheckToken, { error, isSuccess: tokenValid }] = authApi.useLazyCheckTokenQuery();
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [errors, setErrors] = useState<TObject>({});
  const [hidePasswordRule, setHidePasswordRule] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleOnResetPasswordBtnClicked = useCallback(() => {
    const { token } = props;
    if (!token || typeof token !== "string") return;
    const e = validator.validate({
      newPassword,
      confirmPassword,
    });
    setErrors(e);
    if (!validator.valid) return;

    resetPassword({
      token,
      password: newPassword,
    });
  }, [confirmPassword, newPassword, props, resetPassword, validator]);

  useEffect(() => {
    if (isSuccess) {
      router.push("/reset-password/success");
      dispatch(authActions.logout());
    }
  }, [dispatch, isSuccess, router]);

  useEffect(() => {
    handleCheckToken({
      token: router.query.token as string,
    });
  }, [handleCheckToken, router.query]);

  useEffect(() => {
    if (isError) {
      router.push("/expired-resetpassword");
    }
  }, [isError, router]);

  const handleOnPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireNewPassword"];
    delete e["securityNewPassword"];
    delete e["confirmPasswordNotMatch"];
    setErrors(e);
    setNewPassword("");
  }, [errors]);

  const handleOnConfirmPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireConfirmPassword"];
    delete e["confirmPasswordNotMatch"];
    setErrors(e);
    setConfirmPassword("");
  }, [errors]);

  const handleOnChangeNewPassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnPasswordErrorBtnClicked();
      setNewPassword(event.target.value);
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

  const handleTogglePasswordRule = useCallback(() => {
    setHidePasswordRule(!hidePasswordRule);
  }, [hidePasswordRule]);

  const handleOnPasswordTypeBtnClicked = useCallback(() => {
    setShowPassword(!showPassword);
  }, [showPassword]);

  const handleOnConfirmPasswordTypeBtnClicked = useCallback(() => {
    setShowConfirmPassword(!showConfirmPassword);
  }, [showConfirmPassword]);

  const renderNewPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div>
          <label className="text-[14px] leading-5 text-black/70 dark:text-white/70">
            {lang["comp/new-password"]}{" "}
          </label>
          <span className="text-[#DC413A] mb-5">*</span>
        </div>
        <div className="relative mt-1">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
            className={classNames(
              "input-md w-full mt-1 placeholder:text-[#171717]/30 pr-10",
              showPassword ? "font-primary" : "!font-sans",
              errors.requirePassword || errors.securityNewPassword
                ? "input-error pr-20"
                : "input-border",
            )}
            maxLength={30}
            value={newPassword}
            onChange={handleOnChangeNewPassword}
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
        {errors.requireNewPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mt-1 h-[18px]">
            {errors.requireNewPassword}
          </label>
        )}
        {errors.securityNewPassword && !errors.requireNewPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mt-1 h-[18px]">
            {errors.securityNewPassword}
          </label>
        )}
      </div>
    );
  }, [
    errors.requireNewPassword,
    errors.requirePassword,
    errors.securityNewPassword,
    handleOnChangeNewPassword,
    handleOnPasswordTypeBtnClicked,
    lang,
    newPassword,
    showPassword,
  ]);

  const renderConfirmationPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col mt-5">
        <div>
          <label className="text-[14px] leading-5 text-black/70 dark:text-white/70">
            {lang["comp/confirm-new-pass"]}{" "}
          </label>
          <span className="text-[#DC413A] mb-5">*</span>
        </div>
        <div className="relative mt-1">
          <Input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Enter new password"
            className={classNames(
              "input-md w-full mt-1 placeholder:text-[#171717]/30 pr-10",
              showConfirmPassword ? "font-primary" : "!font-sans",
              errors.requireConfirmPassword || errors.confirmPasswordNotMatch
                ? "input-error pr-20"
                : "input-border",
            )}
            maxLength={30}
            value={confirmPassword}
            onChange={handleOnChangeConfirmPassword}
            onEnter={handleOnResetPasswordBtnClicked}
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
          <label className="text-h9 leading-[18px] text-[#D72E33] mt-1 h-[18px]">
            {errors.requireConfirmPassword}
          </label>
        )}
        {errors.confirmPasswordNotMatch && !errors.requireConfirmPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mt-1 h-[18px]">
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
    handleOnResetPasswordBtnClicked,
    lang,
    showConfirmPassword,
  ]);

  const renderPasswordRules = useCallback(() => {
    return (
      <div className="flex flex-col mt-5 bg-[#171717]/[0.07] dark:bg-[#272829] rounded-lg p-4">
        <div
          className={classNames(
            "text-[14px] leading-5 font-semibold w-full flex flex-rows items-center justify-between",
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

  const renderSubmitButton = useCallback(() => {
    return (
      <div>
        <Button
          onClick={handleOnResetPasswordBtnClicked}
          type="button"
          className="contained-primary btn-lg w-[368px] font-bold leading-5"
        >
          {bLoadingResetPassword === "pending" && (
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              <LoadingIcon className="fill-icon-dark animate-spin" />
            </div>
          )}
          <span>{lang["comp/change-pass"]}</span>
        </Button>
      </div>
    );
  }, [bLoadingResetPassword, handleOnResetPasswordBtnClicked, lang]);

  const renderInputs = useCallback(() => {
    return (
      <div className="w-[368px]">
        <div className="text-h2 text-main leading-10 font-semibold mb-8 text-center">
          {lang["comp/reset-password"]}
        </div>
        <div className="mt-5 mb-8">
          {renderNewPasswordInput()}
          {renderConfirmationPasswordInput()}
          {renderPasswordRules()}
        </div>
      </div>
    );
  }, [lang, renderConfirmationPasswordInput, renderNewPasswordInput, renderPasswordRules]);

  useEffect(() => {
    dispatch(authActions.resetLoadingResetPassword());
    dispatch(authActions.resetPasswordTokenExpired());
  }, [dispatch, props.token]);

  const renderMain = useCallback((): React.ReactElement => {
    if (error) return <ResetPasswordTokenAnnouncement />;

    if (tokenValid)
      return (
        <div className="flex flex-row items-stretch min-h-screen">
          <LoginDecorator className="w-1/2 hidden lg:block" />
          <div className="flex flex-1 flex-col justify-center items-center">
            <form
              ref={rfForm}
              className={classNames(
                "w-[368px] lg:w-full max-w-[100%] flex flex-col justify-center items-center grow shrink bg-white dark:bg-[#0f0f0f]",
              )}
            >
              {renderInputs()}
              {renderSubmitButton()}
            </form>
          </div>
        </div>
      );

    return (
      <div className="flex flex-col flex-grow justify-center items-center h-[100vh] dark:bg-[#0f0f0f]">
        <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
      </div>
    );
  }, [error, renderInputs, renderSubmitButton, tokenValid]);

  return renderMain();
};

export default ResetPassword;
