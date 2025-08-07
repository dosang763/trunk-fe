"use client";

import AppButton from "@/components/base/AppButton";
import AppCheckbox from "@/components/base/AppCheckbox";
import AppInput from "@/components/base/AppInput";
import AppInputPassword from "@/components/base/AppInputPassword";
import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { TermsAgreement } from "./TermsAgreement";
import SocialLogin from "./SocialLogin";
import AppDivider from "@/components/base/AppDivider";
import { useForm, useWatch } from "react-hook-form";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { IErrorResponse } from "@/services/type";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import {
  contentWatchedAsyncActions,
  IContentWatched,
} from "@/stores/content/contentWatchedSlice";
import { IContent } from "@/services/content/types/Content.type";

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
}

const LoginForm = (props: ILoginFormProps): React.ReactElement => {
  const dispatch = useAppDispatch();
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
      setIsLoading(true);
      await dispatch(authAsyncActions.login(data)).unwrap();
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(authAsyncActions.getUserInfo({ email: data.email }));
      //Update contentWatched
      dispatch(contentWatchedAsyncActions.getRecentlyWatched());
      if (contentWatched.length > 0)
        dispatch(
          contentWatchedAsyncActions.saveRecentlyWatched({
            contentIds: contentWatched,
          })
        );
      //   window.location.reload();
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
            Log In
          </div>

          <SocialLogin />
          <div className="flex flex-col justify-start items-stretch">
            <AppDivider>Log in with your email</AppDivider>
            <AppInput
              label="Email"
              variant="outlined"
              placeholder="Enter your Email"
              required
              autoFocus
              autoComplete="email"
              {...register("email", {
                required: "This field is required",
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
              label="Password"
              variant="outlined"
              placeholder="Password"
              required
              autoComplete="password"
              classNameRoot="mt-5"
              {...register("password", {
                required: "This field is required",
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
              Keep me logged in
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
              Log in now
            </AppButton>
            <div className="flex justify-between mt-5 mb-[15px]">
              <div className="text-secondary/60 dark:text-neutral-gray8/60 text-sm leading-5 ">
                Not a member yet?
                <div
                  className="ml-1 inline-block cursor-pointer select-none text-sm text-blue font-bold underline"
                  onClick={handleOpenSignUpModal}
                >
                  Sign Up
                </div>
              </div>
              <div
                className="cursor-pointer select-none text-tiny text-blue font-bold underline"
                onClick={handleOpenForgotPasswordModal}
              >
                Forgot Password?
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
