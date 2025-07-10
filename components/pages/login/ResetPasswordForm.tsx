"use client";

import AppButton from "@/components/base/AppButton";
import AppInput from "@/components/base/AppInput";
import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { IErrorResponse } from "@/services/type";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./helper";
import { AuthService } from "@/services/auth/AuthService";
import useModal from "@/hooks/useModal";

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
}

const ResetPasswordForm = ({
  className,
  token,
}: IResetPasswordFormProps): React.ReactElement => {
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
      setErrorSignIn((error as IErrorResponse).message);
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
          "reset-password-form max-w-full pt-[50px] pb-[20px] px-5 lg:px-0 m-auto",
          className
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[30px]">
          <div className="flex flex-col gap-1">
            <div className="text-lg font-bold text-primary2">
              Creat New Password
            </div>
            <span className="text-sm leading-5 text-secondary/60">
              Omkar, please choose a new password that you haven’t used before.
            </span>
          </div>
          <div className="flex flex-col justify-start items-stretch">
            <AppInput
              label="New Password"
              variant="outlined"
              placeholder="Enter Password"
              {...register("newPassword", {
                required: "This field is required",
              })}
              onChange={(e) => {
                const value = e.target.value;
                if (value.trim() !== "") {
                  clearErrors("newPassword");
                }
                register("newPassword").onChange(e);
              }}
              error={errors.newPassword?.message}
              hintMessage={
                <span className="text-tiny text-blue mt-2">
                  Min. 8 characters including letters, numbers and more than 1
                  special character(e.g. !@#$)
                </span>
              }
            />
            <AppInput
              label="Password"
              variant="outlined"
              placeholder="Re-enter Password"
              classNameRoot="mt-5"
              {...register("confirmPassword", {
                required: "This field is required",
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
              Reset Password
            </AppButton>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ResetPasswordForm;
