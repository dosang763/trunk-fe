"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { TermsAgreement } from "./TermsAgreement";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import SocialLogin from "./SocialLogin";
import AppDivider from "@/components/base/AppDivider";
import AppInput from "@/components/base/AppInput";
import { useForm, useWatch } from "react-hook-form";
import { authAsyncActions } from "@/stores/auth/authSlice";
import AppInputPassword from "@/components/base/AppInputPassword";
import AppButton from "@/components/base/AppButton";
import { IErrorResponse } from "@/services/type";

type FormData = {
  email: string;
  password: string;
  rePassword: string;
};

const defaultValues: FormData = {
  email: "",
  password: "",
  rePassword: "",
};

export const RegisterForm = (): React.ReactElement => {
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
  const rePasswordValue = useWatch({ control, name: "rePassword" });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorSignIn, setErrorSignIn] = useState<string>("");

  const actionSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      await dispatch(authAsyncActions.register(data)).unwrap();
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
      console.log(error);
      setErrorSignIn((error as IErrorResponse).message);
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
  }, [emailValue, passwordValue, rePasswordValue]);

  return (
    <form onSubmit={handleSubmit(actionSubmit)}>
      <div
        className={classNames(
          "register-form max-w-full pt-[50px] pb-[20px] px-5 lg:px-0 m-auto"
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[50px]">
          <div className="text-huge font-bold text-center dark:text-white">
            Register with your SNS
          </div>
          <SocialLogin />

          <div className="flex flex-col justify-start items-stretch">
            <AppDivider>Sing Up with email</AppDivider>
            <AppInput
              label="Email"
              variant="outlined"
              placeholder="Enter your E-mail"
              required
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
              classNameRoot="mt-[10px]"
            />
            <AppInputPassword
              label="Password"
              variant="outlined"
              placeholder="Password"
              required
              className="mt-[8px]"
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
              classNameRoot="mt-[20px]"
              classNameLabel="mb-[0px]"
            />
            <AppInputPassword
              label="Confirm Password"
              variant="outlined"
              placeholder="Password"
              required
              className="mt-[8px]"
              {...register("rePassword", {
                required: "This field is required",
                validate: (value) =>
                  value === passwordValue || "Passwords do not match",
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("rePassword");
                }
                register("rePassword").onChange(e);
              }}
              error={errors.rePassword?.message}
              classNameRoot="mt-[20px]"
              classNameLabel="mb-[0px]"
            />
            {errorSignIn && (
              <span className="mt-1 text-sm leading-5 text-error">
                {errorSignIn}
              </span>
            )}

            <AppButton
              size="m"
              className="mt-[30px]"
              type="submit"
              disabled={isLoading}
            >
              Create Account
            </AppButton>
            <div className="flex justify-center mt-5 mb-[15px]">
              <div className="text-secondary/60 font-bold text-sm leading-[130%] dark:text-neutral-gray8/60">
                Are you a Member?
                <div
                  className="ml-1 inline-block cursor-pointer select-none text-sm text-blue font-bold underline"
                  onClick={handleOpenLoginModal}
                >
                  Log In Now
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
