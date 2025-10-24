"use client";

import AppButton from "@/components/base/AppButton";
import AppCheckbox from "@/components/base/AppCheckbox";
import AppDivider from "@/components/base/AppDivider";
import AppInput from "@/components/base/AppInput";
import AppInputPassword from "@/components/base/AppInputPassword";
import { KEY_STORAGE } from "@/constants/const";
import useAuth from "@/hooks/useAuth";
import { usePathname } from "@/i18n/routing";
import { IContent } from "@/services/content/types/Content.type";
import { IErrorResponse } from "@/services/type";
import { getCookieFromClient, setCookieToClient } from "@/stores/actions";
import { authAsyncActions } from "@/stores/auth/authSlice";
import {
  contentWatchedAsyncActions,
  IContentWatched,
} from "@/stores/content/contentWatchedSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { authActions } from "@/stores/auth/authSlice";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import React, { useEffect, useState, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import SocialLogin from "./SocialLogin";
import { TermsAgreement } from "./TermsAgreement";

type FormData = {
  email: string;
  password: string;
};

const defaultValues: FormData = {
  email: "",
  password: "",
};

export interface ILoginFormProps {
  email?: string;
  hiddenSocial?: boolean;
  className?: string;
  onConfirmHandler?: () => void;
}

const LoginForm = (props: ILoginFormProps): React.ReactElement => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { setLoginInfo } = useAuth();
  const {
    control,
    formState: { errors },
    register,
    clearErrors,
    handleSubmit,
  } = useForm<FormData>({
    defaultValues: {
      ...defaultValues,
      email: props.email || defaultValues.email,
    },
    reValidateMode: "onSubmit",
  });
  const emailValue = useWatch({ control, name: "email" });
  const passwordValue = useWatch({ control, name: "password" });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorSignIn, setErrorSignIn] = useState<string>("");
  const [hasUserStartedTyping, setHasUserStartedTyping] =
    useState<boolean>(false);
  const pathname = usePathname();

  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const { socialLoginError } = useAppSelector((state) => state.auth);
  const contentWatched: Omit<IContentWatched, "contentInfo">[] = Object.values(
    contentWatchedView
  )
    .map((i: { idsEpisodeRead: number[]; contentInfo?: IContent }) =>
      [...i.idsEpisodeRead].map((id) => ({
        contentId: i.contentInfo?.id as number,
        episodeId: id,
      }))
    )
    .flat();

  const actionSubmit = async (data: FormData) => {
    try {
      const refStorage = getCookieFromClient(KEY_STORAGE.REF);
      setIsLoading(true);
      const loginData = {
        ...data,
        ...(refStorage && { ref: refStorage }),
      };
      await dispatch(authAsyncActions.login(loginData)).unwrap();
      dispatch(authActions.setSocialLoginError(undefined)); // Clear social login error on successful login
      dispatch(modalSliceActions.shiftFromQueue());

      await dispatch(authAsyncActions.getUserInfo({ email: data.email }));
      dispatch(authAsyncActions.getProfile());
      props.onConfirmHandler?.();
      //Update contentWatched
      dispatch(contentWatchedAsyncActions.getRecentlyWatched());
      if (contentWatched.length > 0)
        dispatch(
          contentWatchedAsyncActions.saveRecentlyWatched({
            contentIds: contentWatched,
          })
        );

      // const profileRes = await dispatch(authAsyncActions.getProfile()).unwrap();
      // const userLang = profileRes?.language?.toLowerCase();
      // await setCookieToClient(KEY_STORAGE.LOCALE, userLang);
      if (refStorage) {
        setCookieToClient(KEY_STORAGE.REF, refStorage);
      }
      // const [, ...segments] = pathname.split("/");
      // window.location.href = `/${userLang}/${segments.join("/")}`;
      // window.location.reload();
    } catch (error) {
      console.log(error);
      setErrorSignIn((error as IErrorResponse).message);
    } finally {
      setIsLoading(false);
    }
  };
  const handleOpenSignUpModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/sign-up",
      })
    );
  };
  const handleOpenForgotPasswordModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/forgot-password",
      })
    );
  };
  useEffect(() => {
    setErrorSignIn("");
  }, [emailValue, passwordValue]);

  // Clear error only when user actively types (not on component mount)
  // Use a ref to track previous values to detect actual changes
  const prevEmailValue = useRef(emailValue);
  const prevPasswordValue = useRef(passwordValue);

  useEffect(() => {
    // Check if values actually changed (not just initial mount)
    const emailChanged = prevEmailValue.current !== emailValue;
    const passwordChanged = prevPasswordValue.current !== passwordValue;

    if (
      (emailChanged || passwordChanged) &&
      socialLoginError &&
      (emailValue || passwordValue)
    ) {
      console.log("Clearing socialLoginError because user typed:", {
        emailChanged,
        passwordChanged,
        emailValue,
        passwordValue,
      });
      dispatch(authActions.setSocialLoginError(undefined));
    }

    // Update refs
    prevEmailValue.current = emailValue;
    prevPasswordValue.current = passwordValue;
  }, [emailValue, passwordValue, dispatch, socialLoginError]);

  console.log("LoginForm - socialLoginError:", socialLoginError);
  console.log("LoginForm - hasUserStartedTyping:", hasUserStartedTyping);
  console.log("LoginForm - emailValue:", emailValue);
  console.log("LoginForm - passwordValue:", passwordValue);

  return (
    <form onSubmit={handleSubmit(actionSubmit)}>
      <div
        className={classNames(
          "login-form max-w-full pt-[50px] pb-[20px] px-5 lg:px-0 m-auto",
          props.className
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[50px]">
          <div className="text-huge font-bold text-center dark:text-white">
            {t("log-in.log-in")}
          </div>

          <SocialLogin />

          {/* Test button for debugging - remove in production */}
          <button
            type="button"
            onClick={() => {
              console.log("Test button clicked - setting error");
              dispatch(
                authActions.setSocialLoginError(
                  "Test error message - this should be visible"
                )
              );
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
          >
            Test Set Error
          </button>

          {/* Social Login Error */}
          {socialLoginError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 dark:bg-red-900/20 dark:border-red-800">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-red-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-red-800 text-sm leading-relaxed flex-1 dark:text-red-200">
                  {socialLoginError}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-start items-stretch">
            <AppDivider>{t("log-in.login-with-email")}</AppDivider>
            <AppInput
              label={t("log-in.email-label")}
              variant="outlined"
              placeholder={t("log-in.email-placeholder")}
              required
              autoFocus
              autoComplete="email"
              {...register("email", {
                required: t("validation.required"),
                pattern: {
                  value:
                    /^[a-zA-Z0-9]+([._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/,
                  message: "Please enter a correct email address",
                },
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("email");
                  setHasUserStartedTyping(true);
                }
                register("email").onChange(e);
              }}
              error={errors.email?.message}
            />
            <AppInputPassword
              label={t("log-in.password-label")}
              variant="outlined"
              placeholder={t("log-in.password-placeholder")}
              required
              autoComplete="password"
              classNameRoot="mt-5"
              {...register("password", {
                required: t("validation.required"),
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("password");
                  setHasUserStartedTyping(true);
                }
                register("password").onChange(e);
              }}
              error={errors.password?.message}
            />

            <AppCheckbox className="mt-5 dark:text-white" size="l">
              {t("log-in.keep-me-logged-in")}
            </AppCheckbox>

            {errorSignIn && (
              <span className="mt-1 text-base leading-5 text-error">
                {errorSignIn}
              </span>
            )}

            <AppButton
              size="m"
              className="mt-[30px]"
              type="submit"
              disabled={isLoading}
            >
              {t("log-in.log-in-now")}
            </AppButton>
            <div className="flex justify-between mt-5 mb-[15px]">
              <div className="text-secondary/60 dark:text-neutral-gray8/60 text-sm leading-5 ">
                {t("log-in.not-remember")}
                <div
                  className="ml-1 inline-block cursor-pointer select-none text-sm text-blue font-bold underline"
                  onClick={handleOpenSignUpModal}
                >
                  {t("log-in.sign-up")}
                </div>
              </div>
              <div
                className="cursor-pointer select-none text-tiny text-blue font-bold underline"
                onClick={handleOpenForgotPasswordModal}
              >
                {t("log-in.forgot-password")}
              </div>
            </div>
            <TermsAgreement />
          </div>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;
