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
import React, { useEffect, useState } from "react";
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
  const [initialEmailValue, setInitialEmailValue] = useState<string>("");
  const [initialPasswordValue, setInitialPasswordValue] = useState<string>("");
  const pathname = usePathname();

  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const { socialLoginError } = useAppSelector((state) => state.auth);

  // Debug logs
  console.log("LoginForm - socialLoginError:", socialLoginError);
  console.log("LoginForm - hasUserStartedTyping:", hasUserStartedTyping);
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
      dispatch(modalSliceActions.shiftFromQueue());

      dispatch(authAsyncActions.getUserInfo({ email: data.email }));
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
    // Clear social login error when user starts typing (but not immediately)
    if (socialLoginError && hasUserStartedTyping) {
      dispatch(authActions.setSocialLoginError(undefined));
    }
  }, [hasUserStartedTyping, socialLoginError, dispatch]);

  // Set initial values on mount
  useEffect(() => {
    setInitialEmailValue(emailValue);
    setInitialPasswordValue(passwordValue);
  }, []);

  // Track when user starts typing (only when values change from initial)
  useEffect(() => {
    if (
      emailValue !== initialEmailValue ||
      passwordValue !== initialPasswordValue
    ) {
      setHasUserStartedTyping(true);
    }
  }, [emailValue, passwordValue, initialEmailValue, initialPasswordValue]);

  console.log("hasUserStartedTyping", hasUserStartedTyping);
  console.log("emailValue", emailValue);
  console.log("passwordValue", passwordValue);
  console.log("initialEmailValue", initialEmailValue);
  console.log("initialPasswordValue", initialPasswordValue);
  console.log("socialLoginError", socialLoginError);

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

          {/* Social Login Error */}
          {socialLoginError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3">
                {/* Social Media Icons */}
                <p className="text-gray-800 text-sm leading-relaxed flex-1">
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
