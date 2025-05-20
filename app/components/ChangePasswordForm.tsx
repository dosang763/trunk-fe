import classNames from "classnames";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import methods from "validator";
import { PASSWORD_ERROR } from "../classes/User";
import { TObject, TRule } from "../classes/Validator";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { accountSliceActions } from "../features/account/account";
import { authActions } from "../features/auth/authSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useValidator } from "../hooks/useValidator";
import authApi from "../services/query/endpoints/auth";
import userApi from "../services/query/endpoints/user";
import { Button } from "./bases/Button";
import { Input } from "./bases/Input";
import CloseEyeIcon from "./icons/CloseEyeIcon";
import EyeIcon from "./icons/EyeIcon";
import HalfArrowLeftIcon from "./icons/HalfArrowLeftIcon";
import { matchPassword, securityPassword } from "../utils/rulesValidation";

const rules: TRule[] = [
  {
    field: "currentPassword",
    type: "requireCurrentPassword",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
  {
    field: "newPassword",
    type: "requireNewPassword",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
  {
    field: "newPassword",
    type: "securityNewPassword",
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
    args: ["newPassword"],
    message: "Passwords do not match",
  },
];

export const ChangePasswordForm = (): React.ReactElement => {
  const { lang } = useContext(AppContext).state;
  const router = useRouter();

  const validator = useValidator(rules);

  const [changePassword, changePasswordResult] = userApi.useLazyChangePasswordQuery();

  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [hidePasswordRule, setHidePasswordRule] = useState(true);
  const [errors, setErrors] = useState<TObject>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [logout] = authApi.useLogoutMutation();

  const handleOnCurrentPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireCurrentPassword"];
    delete e["notMatchWithCurrentPassword"];
    setErrors(e);
    setCurrentPassword("");
  }, [errors]);

  const handleOnNewPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireNewPassword"];
    delete e["securityNewPassword"];
    delete e["sameWithOldPassword"];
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

  const handleOnChangeCurrentPassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnCurrentPasswordErrorBtnClicked();
      setCurrentPassword(event.target.value);
    },
    [handleOnCurrentPasswordErrorBtnClicked],
  );

  const handleOnChangeNewPassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnNewPasswordErrorBtnClicked();
      setNewPassword(event.target.value);
    },
    [handleOnNewPasswordErrorBtnClicked],
  );

  const handleOnChangeConfirmPassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnConfirmPasswordErrorBtnClicked();
      setConfirmPassword(event.target.value);
    },
    [handleOnConfirmPasswordErrorBtnClicked],
  );

  const handleChangePassword = useCallback(() => {
    validator.validate({
      currentPassword,
      newPassword,
      confirmPassword,
    });

    if (!validator.valid) {
      setErrors(validator.errors);
      return;
    }

    changePassword({
      currentPassword,
      newPassword,
    });
  }, [confirmPassword, newPassword, validator, changePassword, currentPassword]);

  const handleOnPasswordTypeBtnClicked = useCallback(() => {
    setShowPassword(!showPassword);
  }, [showPassword]);

  const handleOnNewPasswordTypeBtnClicked = useCallback(() => {
    setShowNewPassword(!showNewPassword);
  }, [showNewPassword]);

  const handleOnConfirmPasswordTypeBtnClicked = useCallback(() => {
    setShowConfirmPassword(!showConfirmPassword);
  }, [showConfirmPassword]);

  const handleTogglePasswordRule = useCallback(() => {
    setHidePasswordRule(!hidePasswordRule);
  }, [hidePasswordRule]);

  const handleUpdateError = useCallback(
    (error: Record<string, { message: string; type: string }>) => {
      const cloneErr = { ...errors };
      switch (error.data.type) {
        case PASSWORD_ERROR.PASSWORD_WRONG:
          cloneErr.notMatchWithCurrentPassword = error.data.message;
          break;
        case PASSWORD_ERROR.SAME_PASSWORD:
          cloneErr.sameWithOldPassword = error.data.message;
          break;
        default:
          break;
      }
      setErrors({ ...cloneErr });
    },
    [errors],
  );

  const channelLogout = new BroadcastChannel("logout_success");

  const handleLogout = useCallback(async () => {
    await logout(undefined);
    dispatch(authActions.startLogout());
    dispatch(authActions.logout());
    dispatch(accountSliceActions.changeAccount(undefined));
    router.replace(ROUTER.LOGIN);
    channelLogout.postMessage("Logout success!");
  }, [dispatch, logout, router]);

  useEffect(() => {
    if (changePasswordResult.isSuccess) {
      handleLogout();
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Change password successfully.",
        }),
      );
    }
  }, [dispatch, changePasswordResult.isSuccess, handleLogout]);

  useEffect(() => {
    if (changePasswordResult.isError) {
      const error = changePasswordResult.error as Record<string, { message: string; type: string }>;
      handleUpdateError(error);
    }
  }, [changePasswordResult.isError]);

  const renderCurrentPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div className="mb-2 last:mb-0">
          <label className="text-[#000000B2] text-[14px] leading-[14px] dark:text-white/70">
            {lang["auth/current-password"]}
          </label>
        </div>
        <div className="relative">
          <Input
            name="currentPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={classNames(
              "input-md placeholder:text-black/30 w-full",
              "w-full pr-10",
              showPassword ? "font-primary" : "font-primary",
              errors.requireCurrentPassword || errors.notMatchWithCurrentPassword
                ? "input-error pr-20"
                : "input-border",
            )}
            maxLength={30}
            autoComplete="off"
            value={currentPassword}
            onChange={handleOnChangeCurrentPassword}
            onEnter={handleChangePassword}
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
        {errors.requireCurrentPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] h-[18px] mt-1">
            {errors.requireCurrentPassword}
          </label>
        )}
        {errors.notMatchWithCurrentPassword && !errors.requireCurrentPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mb-2 h-[18px] mt-1">
            {errors.notMatchWithCurrentPassword}
          </label>
        )}
      </div>
    );
  }, [
    errors.notMatchWithCurrentPassword,
    errors.requireCurrentPassword,
    handleOnPasswordTypeBtnClicked,
    lang,
    currentPassword,
    showPassword,
    handleChangePassword,
    handleOnChangeCurrentPassword,
  ]);

  const renderNewPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div className="mb-2 last:mb-0">
          <label className="text-[#000000B2] text-[14px] leading-[14px] dark:text-white/70">
            {lang["auth/new-password"]}
          </label>
        </div>
        <div className="relative">
          <Input
            name="newPassword"
            type={showNewPassword ? "text" : "password"}
            placeholder="Enter password"
            className={classNames(
              "input-md w-full mt-1 placeholder:text-[#171717]/30 pr-10",
              "w-full pr-10",
              showNewPassword ? "font-primary" : "font-primary",
              errors.requireNewPassword || errors.sameWithOldPassword
                ? "input-error pr-20"
                : "input-border",
            )}
            maxLength={30}
            autoComplete="off"
            value={newPassword}
            onChange={handleOnChangeNewPassword}
            onEnter={handleChangePassword}
          />

          {!showNewPassword ? (
            <div
              onClick={handleOnNewPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3 opacity-50"
            >
              <CloseEyeIcon />
            </div>
          ) : (
            <div
              onClick={handleOnNewPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon />
            </div>
          )}
        </div>
        {errors.requireNewPassword && (
          <label className="text-[14px] leading-[18px] text-[#D72E33] mt-1 h-[18px]">
            {errors.requireNewPassword}
          </label>
        )}
        {errors.securityNewPassword && !errors.requireNewPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mb-2 h-[18px] mt-1">
            {errors.securityNewPassword}
          </label>
        )}
        {errors.sameWithOldPassword && !errors.requireNewPassword && (
          <label className="text-h9 leading-[18px] text-[#D72E33] mb-2 h-[18px] mt-1">
            {errors.sameWithOldPassword}
          </label>
        )}
      </div>
    );
  }, [
    handleChangePassword,
    newPassword,
    lang,
    showNewPassword,
    handleOnNewPasswordTypeBtnClicked,
    handleOnChangeNewPassword,
    errors.requireNewPassword,
    errors.securityNewPassword,
    errors.sameWithOldPassword,
  ]);

  const renderReRenderNewPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col">
        <div className="mb-2 last:mb-0">
          <label className="text-[#000000B2] text-[14px] leading-[14px] dark:text-white/70">
            {lang["auth/re-enter-password"]}
          </label>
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
            onEnter={handleChangePassword}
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
    handleChangePassword,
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

  const handleClickOnCancelBtn = useCallback(() => {
    router.push(ROUTER.MY_PROFILE);
  }, [router]);

  return (
    <>
      <Head>
        <title>{lang["profile/change-password"]} - TOO3</title>
      </Head>
      <div className="flex flex-col w-full px-6 pt-[30px] pb-[60px] lg:py-0 lg:px-0 lg:w-[368px] justify-start items-stretch gap-4">
        <div className="font-bold text-[45px] leading-[45px] dark:text-[#FFFFFFE5] mb-[28px]">
          {lang["profile/change-password"]}
        </div>
        {renderCurrentPasswordInput()}
        {renderNewPasswordInput()}
        {renderReRenderNewPasswordInput()}
        {renderPasswordRules()}
        <Button
          type="button"
          className="btn-lg contained-default mt-[28px] dark:bg-[#232323] dark:text-[#898989] dark:border-[#FFFFFF33]"
          onClick={handleClickOnCancelBtn}
          disabled={changePasswordResult.isLoading}
        >
          {lang["button/cancel"]}
        </Button>
        <Button
          type="button"
          className="btn-lg contained-primary"
          onClick={handleChangePassword}
          disabled={changePasswordResult.isLoading}
        >
          {lang["profile/change-password"]}
        </Button>
      </div>
    </>
  );
};
