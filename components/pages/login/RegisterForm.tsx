"use client";

import AppButton from "@/components/base/AppButton";
import AppDivider from "@/components/base/AppDivider";
import AppInput from "@/components/base/AppInput";
import AppInputPassword from "@/components/base/AppInputPassword";
import { KEY_STORAGE } from "@/constants/const";
import { ERROR_SOMETHING_WRONG } from "@/constants/error";
import { routing } from "@/i18n/routing";
import { IErrorResponse } from "@/services/type";
import { getCookieFromClient, setCookieToClient } from "@/stores/actions";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import classNames from "classnames";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import SocialLogin from "./SocialLogin";
import { TermsAgreement } from "./TermsAgreement";
import {
  clearSocialLoginError,
  setSocialLoginError,
} from "@/stores/auth/socialService";

type FormData = {
  email: string;
  password: string;
  confirmPassword: string;
  language: string;
  ref: string;
};

const defaultValues: FormData = {
  email: "",
  password: "",
  confirmPassword: "",
  language: routing.defaultLocale,
  ref: "",
};

export const RegisterForm = (): React.ReactElement => {
  const localeI18n = useLocale();
  const t = useTranslations("common");
  const locale = useLocale();
  const dispatch = useAppDispatch();
  const {
    control,
    formState: { errors },
    register,
    clearErrors,
    handleSubmit,
  } = useForm<FormData>({
    defaultValues,
    reValidateMode: "onSubmit",
  });
  const emailValue = useWatch({ control, name: "email" });
  const passwordValue = useWatch({ control, name: "password" });
  const confirmPasswordValue = useWatch({ control, name: "confirmPassword" });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorSignIn, setErrorSignIn] = useState<React.ReactNode>("");
  const [errorDeletedAccount, setErrorDeletedAccount] =
    useState<boolean>(false);
  const [errorSanctionNotExpired, setErrorSanctionNotExpired] =
    useState<boolean>(false);

  const actionSubmit = async (data: FormData) => {
    try {
      const refCookie = getCookieFromClient(KEY_STORAGE.REF);
      const refValue = refCookie || "";

      const body = {
        ...data,
        language: localeI18n,
        ref: refValue,
      } as FormData;

      setIsLoading(true);
      await dispatch(authAsyncActions.register(body)).unwrap();

      // After successful registration (with tokens), fetch user info
      await dispatch(authAsyncActions.getUserInfo({ email: data.email }));
      dispatch(authAsyncActions.getProfile());

      // Save ref to localStorage for future use
      if (refValue) {
        setCookieToClient(KEY_STORAGE.REF, refValue);
      }

      dispatch(modalSliceActions.shiftFromQueue());
      // dispatch(
      //   modalSliceActions.addToQueue({
      //     type: "popup/verification-email",
      //     propsState: {
      //       email: res.email,
      //     },
      //   })
      // );
    } catch (error) {
      console.error(error);

      const apiError = error as IErrorResponse | undefined;

      if (
        apiError &&
        (apiError.statusCode === 409 || /already/i.test(apiError?.message))
      ) {
        setErrorSignIn(t("validation.email-exists"));
      } else if (
        apiError?.message?.includes("Server Action") ||
        apiError?.message?.includes("not found on the server")
      ) {
        setErrorSignIn(ERROR_SOMETHING_WRONG);
      } else {
        setErrorSignIn(apiError?.message || ERROR_SOMETHING_WRONG);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenLoginModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/login",
      })
    );
  };

  useEffect(() => {
    setErrorSignIn("");
    setErrorDeletedAccount(false);
    setErrorSanctionNotExpired(false);
  }, [emailValue, passwordValue, confirmPasswordValue]);

  // Listen for social login errors and route to Redux for global handling
  useEffect(() => {
    const channel = new BroadcastChannel("login_deleted_account_error");

    channel.onmessage = (event) => {
      if (event.data.type === "SOCIAL_LOGIN_DELETED_ACCOUNT_ERROR") {
        dispatch(setSocialLoginError("this_account_has_been_deleted"));
      }
    };

    return () => {
      channel.close();
    };
  }, [dispatch, locale]);

  const socialError = useAppSelector((state) => state.socialLogin.error);

  // useEffect(() => {
  //   if (!socialError) return;
  //   if (socialError === "this_account_has_been_deleted") {
  //     setErrorDeletedAccount(true);
  //   } else if (socialError === "user_sanction_not_expired") {
  //     const supportEmail = t("log-in.user-sanction-not-expired.support-email");
  //     const subject = encodeURIComponent(
  //       t("log-in.user-sanction-not-expired.mailto-subject")
  //     );
  //     const body = encodeURIComponent(
  //       t("log-in.user-sanction-not-expired.mailto-body")
  //     );
  //     setErrorSignIn(
  //       <div className="text-sm text-center leading-5 text-primary2 dark:text-white bg-red1 dark:bg-red2 px-[5px] py-2.5 mt-4 rounded-lg">
  //         {t("log-in.user-sanction-not-expired.title")}
  //         <br />
  //         <div className="max-w-[285px] m-auto">
  //           {t("log-in.user-sanction-not-expired.message")}
  //         </div>
  //         <div className="text-blue mt-2.5">
  //           {t("log-in.user-sanction-not-expired.support-label")}{" "}
  //           <a
  //             href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
  //             className="text-blue hover:underline"
  //           >
  //             {supportEmail}
  //           </a>
  //         </div>
  //       </div>
  //     );
  //   }
  // }, [socialError, t]);

  //che kiem tra error login sns

  const supportEmail = t("log-in.user-sanction-not-expired.support-email");
  const subject = encodeURIComponent(
    t("log-in.user-sanction-not-expired.mailto-subject")
  );
  const body = encodeURIComponent(
    t("log-in.user-sanction-not-expired.mailto-body")
  );
  useEffect(() => {
    if (socialError === "this_account_has_been_deleted") {
      // Check if sign-up modal is currently open, if not, open it

      setErrorDeletedAccount(true);
      dispatch(clearSocialLoginError());
    } else if (socialError === "user_sanction_not_expired") {
      setErrorSanctionNotExpired(true);

      // setErrorSignIn(
      //   <div className="text-sm text-center leading-5 text-primary2 dark:text-white bg-red1 dark:bg-red2 px-[5px] py-2.5 mt-4 rounded-lg">
      //     {t("log-in.user-sanction-not-expired.title")}
      //     <br />
      //     <div className="max-w-[285px] m-auto">
      //       {t("log-in.user-sanction-not-expired.message")}
      //     </div>
      //     <div className="text-blue mt-2.5">
      //       {t("log-in.user-sanction-not-expired.support-label")}{" "}
      //       <a
      //         href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
      //         className="text-blue hover:underline"
      //       >
      //         {supportEmail}
      //       </a>
      //     </div>
      //   </div>
      // );
      dispatch(clearSocialLoginError());
    }
  }, [socialError, dispatch, t]);

  return (
    <form onSubmit={handleSubmit(actionSubmit)}>
      <div
        className={classNames(
          "register-form max-w-full pt-[14px] lg:pt-[17px] pb-[20px] px-5 lg:px-0 m-auto"
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[50px]">
          <div className="text-huge font-bold text-center dark:text-white mr-2 sm:mr-0">
            {t("sign-up.title")}
          </div>
          <div>
            <SocialLogin
              currentModalType="popup/sign-up"
              onClearErrors={() => {
                setErrorSignIn("");
                setErrorDeletedAccount(false);
                setErrorSanctionNotExpired(false);
                dispatch(clearSocialLoginError());
              }}
            />

            {errorDeletedAccount && (
              <div className="px-[5px] mt-[10px] py-[10px] rounded-lg bg-red1 dark:bg-red2 text-center">
                <span className="text-[14px] leading-[20px] text-primary2 dark:text-white whitespace-pre-line">
                  {t("social-login.account-deleted-message")}
                </span>
              </div>
            )}
            {errorSanctionNotExpired && (
              <div className="text-sm text-center leading-5 text-primary2 dark:text-white bg-red1 dark:bg-red2 px-[5px] py-2.5 mt-4 rounded-lg">
                {t("log-in.user-sanction-not-expired.title")}
                <br />
                <div className="max-w-[285px] m-auto">
                  {t("log-in.user-sanction-not-expired.message")}
                </div>
                <div className="text-blue mt-2.5">
                  {t("log-in.user-sanction-not-expired.support-label")}{" "}
                  <a
                    href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
                    className="text-blue hover:underline"
                  >
                    {supportEmail}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-start items-stretch">
            <AppDivider>{t("sign-up.sign-up-with-email")}</AppDivider>
            <AppInput
              label={t("log-in.email-label")}
              variant="outlined"
              placeholder={t("sign-up.email-placeholder")}
              required
              {...register("email", {
                required: t("validation.required"),
                pattern: {
                  value:
                    /^[a-zA-Z0-9]+([._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/,
                  message: t("validation.email-incorrect"),
                },
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("email");
                }
                register("email").onChange(e);
              }}
              onFocus={() => setErrorDeletedAccount(false)}
              error={errors.email?.message}
              classNameRoot="mt-[10px]"
            />
            <AppInputPassword
              label={t("log-in.password-label")}
              variant="outlined"
              placeholder={t("log-in.password-placeholder")}
              required
              className="mt-[8px]"
              {...register("password", {
                required: t("validation.required"),
                minLength: {
                  value: 6,
                  message: t("validation.password-length"),
                },
              })}
              onFocus={() => setErrorDeletedAccount(false)}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("password");
                }
                register("password").onChange(e);
              }}
              classNameRoot="mt-[20px]"
              classNameLabel="mb-[0px]"
            />
            <AppInputPassword
              label={t("manage-account.confirm-password")}
              variant="outlined"
              placeholder={t("log-in.password-placeholder")}
              required
              className="mt-[8px]"
              {...register("confirmPassword", {
                required: t("validation.required"),
                validate: (value) =>
                  value === passwordValue || t("validation.password-not-match"),
              })}
              onFocus={() => setErrorDeletedAccount(false)}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("confirmPassword");
                }
                register("confirmPassword").onChange(e);
              }}
              classNameRoot="mt-[20px]"
              classNameLabel="mb-[0px]"
            />
            {(errors.password?.message || errors.confirmPassword?.message) && (
              <span className="mt-2 text-sm leading-5 text-error">
                {(errors.password?.message as string) ||
                  (errors.confirmPassword?.message as string)}
              </span>
            )}
            {errorSignIn &&
              (typeof errorSignIn === "string" ? (
                <span className="mt-2 text-sm leading-5 text-error">
                  {errorSignIn}
                </span>
              ) : (
                errorSignIn
              ))}

            <AppButton
              size="m"
              className="mt-[30px]"
              type="submit"
              disabled={isLoading}
            >
              {t("sign-up.sign-up")}
            </AppButton>
            <div className="flex justify-center mt-5 mb-[15px]">
              <div className="text-secondary/60 font-bold text-sm leading-[130%] dark:text-neutral-gray8/60">
                {t("sign-up.are-you-member")}
                <div
                  className="ml-1 inline-block cursor-pointer select-none text-sm text-blue font-bold underline"
                  onClick={handleOpenLoginModal}
                >
                  {t("log-in.log-in-now")}
                </div>
              </div>
            </div>
            <TermsAgreement />
          </div>
        </div>
      </div>
    </form>
  );
};
