"use client";

import AppButton from "@/components/base/AppButton";
import AppInput from "@/components/base/AppInput";
import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { IErrorResponse } from "@/services/type";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./helper";
import useModal from "@/hooks/useModal";
import { AuthService } from "@/stores/auth/AuthService";
import { useTranslations } from "next-intl";
import { AxiosError } from "axios";

type FormData = {
  newPassword: string;
  confirmPassword: string;
};

const defaultValues: FormData = {
  newPassword: "",
  confirmPassword: "",
};

export interface IResetPasswordFormProps {
  className?: string;
  token: string;
  email: string;
}

const ResetPasswordForm = ({
  className,
  token,
  email,
}: IResetPasswordFormProps): React.ReactElement => {
  const t = useTranslations("common");
  const { shift, openModal } = useModal();
  const {
    control,
    formState: { errors },
    register,
    clearErrors,
    handleSubmit,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    reValidateMode: "onChange",
    defaultValues,
  });
  const emailValue = useWatch({ control, name: "newPassword" });
  const passwordValue = useWatch({ control, name: "confirmPassword" });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorSignIn, setErrorSignIn] = useState<string>("");

  const actionSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      await AuthService.resetPassword({
        token,
        password: data.newPassword,
      });
      shift();
      openModal({
        type: "popup/reset-password-success",
      });
      //   window.location.reload();
    } catch (error) {
      console.log(error);
      const err = error as AxiosError<IErrorResponse>;
      const message =
        err.response?.data?.message ||
        err.message ||
        (error as IErrorResponse).message;
      if (message === "Password must contain at least 6 characters.") {
        setErrorSignIn(t("validation.password-length"));
      } else {
        setErrorSignIn(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setErrorSignIn("");
  }, [emailValue, passwordValue]);

  return (
    <form onSubmit={handleSubmit(actionSubmit)}>
      <div
        className={classNames(
          "reset-password-form max-w-full pt-[50px] pb-[20px] px-5 lg:px-0 m-auto min-h-[550px]",
          className
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[30px]">
          <div className="flex flex-col gap-1">
            <div className="text-lg font-bold text-primary2 dark:text-white">
              {t("create-new-password.title")}
            </div>
            <span className="text-sm leading-5 text-secondary/60 dark:text-neutral-gray8/60">
              {t("create-new-password.note", { email })}
            </span>
          </div>
          <div className="flex flex-col justify-start items-stretch">
            <AppInput
              label={t("create-new-password.new-password")}
              variant="outlined"
              placeholder={t("create-new-password.enter-password")}
              {...register("newPassword", {
                required: t("validation.required"),
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("newPassword");
                }
                register("newPassword").onChange(e);
              }}
              error={errors.newPassword?.message}
              // hintMessage={
              //   <span className="text-tiny text-blue mt-2">
              //     {t("validation.min-8-characters")}
              //   </span>
              // }
            />
            <AppInput
              label={t("log-in.password-label")}
              variant="outlined"
              placeholder={t("create-new-password.re-enter-password")}
              classNameRoot="mt-5"
              {...register("confirmPassword", {
                required: t("validation.required"),
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("confirmPassword");
                }
                register("confirmPassword").onChange(e);
              }}
              error={errors.confirmPassword?.message}
            />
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
              {t("create-new-password.reset-password")}
            </AppButton>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ResetPasswordForm;
