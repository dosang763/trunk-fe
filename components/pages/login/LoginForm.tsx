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
  const [errorSignIn, setErrorSignIn] = useState<React.ReactNode>("");
  const [errorDeletedAccount, setErrorDeletedAccount] =
    useState<boolean>(false);
  const [errorSanctionNotExpired, setErrorSanctionNotExpired] =
    useState<boolean>(false);
  const [errorSanctionFromSNS, setErrorSanctionFromSNS] =
    useState<boolean>(false);
  const pathname = usePathname();
  const locale = useLocale();
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );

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
      // dispatch(authActions.setSocialLoginError(undefined)); // Clear social login error on successful login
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
      const err = error as IErrorResponse;
      if (err?.key === "user_sanction_not_expired") {
        setErrorSanctionNotExpired(true);
        setErrorSanctionFromSNS(false);
        const supportEmail = t(
          "log-in.user-sanction-not-expired.support-email"
        );
        const subject = encodeURIComponent(
          t("log-in.user-sanction-not-expired.mailto-subject")
        );
        const body = encodeURIComponent(
          t("log-in.user-sanction-not-expired.mailto-body")
        );
        setErrorSignIn(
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
        );
      } else {
        setErrorSignIn(err.message);
      }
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
    setErrorDeletedAccount(false);
    setErrorSanctionNotExpired(false);
    setErrorSanctionFromSNS(false);
  }, [emailValue, passwordValue]);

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

  ///check error login sns

  const supportEmail = t("log-in.user-sanction-not-expired.support-email");
  const subject = encodeURIComponent(
    t("log-in.user-sanction-not-expired.mailto-subject")
  );
  const body = encodeURIComponent(
    t("log-in.user-sanction-not-expired.mailto-body")
  );

  useEffect(() => {
    if (socialError === "this_account_has_been_deleted") {
      setErrorDeletedAccount(true);
      dispatch(clearSocialLoginError());
    } else if (socialError === "user_sanction_not_expired") {
      setErrorSanctionNotExpired(true);
      setErrorSanctionFromSNS(true);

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
  }, [socialError]);

  return (
    <form onSubmit={handleSubmit(actionSubmit)}>
      <div
        className={classNames(
          "login-form max-w-full pt-[14px] lg:pt-[17px] pb-[20px] px-5 lg:px-0 m-auto",
          props.className
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[50px]">
          <div className="text-huge font-bold text-center dark:text-white">
            {t("log-in.log-in")}
          </div>
          <div>
            <SocialLogin
              currentModalType="popup/login"
              onClearErrors={() => {
                setErrorDeletedAccount(false);
                setErrorSanctionNotExpired(false);
                setErrorSanctionFromSNS(false);
                setErrorSignIn("");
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
              onFocus={() => setErrorDeletedAccount(false)}
              error={
                errors.email?.message ||
                (errorSanctionNotExpired && !errorSanctionFromSNS
                  ? " "
                  : undefined)
              }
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
              onFocus={() => setErrorDeletedAccount(false)}
              error={
                errors.password?.message ||
                (errorSanctionNotExpired && !errorSanctionFromSNS
                  ? " "
                  : undefined)
              }
            />
            {errorSignIn &&
              (typeof errorSignIn === "string" ? (
                <span className="mt-1 text-base leading-5 text-error whitespace-pre-line">
                  {errorSignIn}
                </span>
              ) : (
                errorSignIn
              ))}

            <AppCheckbox className="mt-5 dark:text-white" size="l">
              {t("log-in.keep-me-logged-in")}
            </AppCheckbox>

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
