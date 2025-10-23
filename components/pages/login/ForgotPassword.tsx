import React, { useEffect, useState } from "react";

import classNames from "classnames";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import AppInput from "@/components/base/AppInput";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "@/stores/hook";
import AppButton from "@/components/base/AppButton";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { IErrorResponse } from "@/services/type";
import { useTranslations } from "next-intl";

type FormData = {
  email: string;
};

const defaultValues: FormData = {
  email: "",
};

type Props = {
  email?: string;
  setStep?: (step: number) => void;
  setEmail?: (email: string) => void;
};

const ForgotPassword: React.FC<Props> = ({ email, setStep, setEmail }) => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [errorSignIn, setErrorSignIn] = useState<string>("");
  const [errorKey, setErrorKey] = useState<string>("");

  const {
    formState: { errors },
    reset,
    register,
    clearErrors,
    handleSubmit,
  } = useForm<FormData>({
    defaultValues,
    reValidateMode: "onSubmit",
  });

  const actionSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      await dispatch(authAsyncActions.resendForgotPassword(data)).unwrap();
      setStep?.(1);
      setEmail?.(data.email);
    } catch (error) {
      if (
        (error as IErrorResponse).key === "cannot_reset_password_social_login"
      ) {
        setErrorKey("cannot_reset_password_social_login");
        setErrorSignIn(t("forgot-password.error-social-login"));
      } else {
        setErrorKey("");
        setErrorSignIn((error as IErrorResponse).message);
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
    if (email)
      reset({
        email,
      });
  }, [email, reset]);

  return (
    <form onSubmit={handleSubmit(actionSubmit)}>
      <div
        className={classNames(
          "forgot-password-form max-w-full pt-[30px] pb-[20px] px-5 lg:px-0 m-auto"
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[30px]">
          <div className="text-left">
            <div className="text-lg text-primary2 font-bold lg:mt-[9px] dark:text-white">
              {t("forgot-password.title")}
            </div>
            <div className="text-sm leading-5 text-secondary/60 mt-[5px] dark:text-neutral-gray8/60">
              {t("forgot-password.note")}
            </div>
          </div>
          <div className="flex flex-col justify-start items-stretch">
            <AppInput
              label={t("log-in.email-label")}
              variant="outlined"
              placeholder={t("log-in.email-placeholder")}
              required
              {...register("email", {
                required: t("validation.required"),
                pattern: {
                  value:
                    /^[a-zA-Z0-9]+([._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/,
                  message: t("validation.email-incorrect-forgot-password"),
                },
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("email");
                  setErrorSignIn("");
                  setErrorKey("");
                }
                register("email").onChange(e);
              }}
              error={errors.email?.message}
            />
            {errorSignIn &&
              errorKey !== "cannot_reset_password_social_login" && (
                <span className="mt-1 text-sm leading-5 text-error">
                  {errorSignIn}
                </span>
              )}
            {errorKey === "cannot_reset_password_social_login" && (
              <div className="flex flex-col gap-1 bg-red1 dark:bg-red2 mt-[10px] rounded-[10px] px-[5px] py-[20px] text-center">
                <span className="text-[14px] leading-5 text-primary2 dark:text-white">
                  {t("forgot-password.error-social-login")}
                </span>
              </div>
            )}
            <AppButton type="submit" className="mt-[30px]" disabled={isLoading}>
              {t("forgot-password.reset-password")}
            </AppButton>
            <div className="flex justify-end mt-5">
              <div className="text-sm leading-[100%] font-medium dark:text-white">
                {t("forgot-password.go-back-to-login")}
                <div
                  className="ml-1 inline-block cursor-pointer text-blue underline"
                  onClick={handleOpenLoginModal}
                >
                  {t("forgot-password.log-in")}
                </div>{" "}
                {t("forgot-password.page")}.
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ForgotPassword;
