import React, { useCallback, useContext, useEffect, useState } from "react";
import methods from "validator";

import classNames from "classnames";
import { useRouter } from "next/router";
import { TObject, TRule } from "../../app/classes/Validator";
import { Button } from "../../app/components/bases/Button";
import { Input } from "../../app/components/bases/Input";
import { useValidator } from "../../app/hooks/useValidator";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import authApi from "../services/query/endpoints/auth";
import LoadingIcon from "./icons/LoadingIcon";

const validEmail = (value: string) => {
  if (value !== "") return methods.isEmail(value, { ignore_max_length: true });
  return true;
};

const rules: TRule[] = [
  {
    field: "email",
    type: "requireEmail",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
  {
    field: "email",
    type: "validEmail",
    method: validEmail,
    when: true,
    message: "Please enter a valid email address",
  },
];
type Props = {
  setStep?: (step: number) => void;
  setEmail?: (email: string) => void;
};

const ForgotPassword: React.FC<Props> = ({ setStep, setEmail }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const validator = useValidator(rules);
  const [forgotPassword, forgetPasswordResult] = authApi.useForgotPasswordMutation();
  const authState = useAppSelector((state) => state.auth);

  const { bLoadingForgotPassword, forgotPasswordErrors } = useAppSelector((state) => state.auth);

  const { lang } = useContext(AppContext).state;

  const [errors, setErrors] = useState<TObject>({});
  const [, setSentRequest] = useState(false);

  const handleOnRetrievePasswordBtnClicked = useCallback(() => {
    validator.validate({
      email: authState.email?.trim() || "",
    });

    if (!validator.valid) {
      setErrors(validator.errors);
      return;
    }

    forgotPassword({
      email: authState.email?.trim() || "",
    });
  }, [authState.email, forgotPassword, validator]);

  const handleOnEmailErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireEmail"];
    delete e["validEmail"];
    delete e["notRegisteredEmail"];
    setErrors(e);
    dispatch(authActions.setEmail(undefined));
  }, [dispatch, errors]);

  const handleOnChangeEmail: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnEmailErrorBtnClicked();
      dispatch(authActions.setEmail(event.target.value));

      forgetPasswordResult.reset();
    },
    [dispatch, forgetPasswordResult, handleOnEmailErrorBtnClicked]
  );

  useEffect(() => {
    if (forgotPasswordErrors && forgotPasswordErrors.message) {
      setErrors({
        notRegisteredEmail: forgotPasswordErrors.message,
      });
    }
    if (
      (forgotPasswordErrors && forgotPasswordErrors.conflict) ||
      bLoadingForgotPassword === "fulfilled"
    ) {
      setSentRequest(true);
    }
    return () => {
      setErrors({});
    };
  }, [forgotPasswordErrors, bLoadingForgotPassword, dispatch]);

  useEffect(() => {
    if (forgetPasswordResult.isSuccess && setStep && setEmail) {
      // router.push("/resend-password");
      setStep(1);
      setEmail(authState.email?.trim() || "");
    }
  }, [authState.email, dispatch, forgetPasswordResult.isSuccess, router]);

  useEffect(() => {
    dispatch(authActions.resetForgotPasswordErrors());
  }, [dispatch]);

  useEffect(() => {
    return () => {
      dispatch(authActions.setDefaultValue());
    };
  }, [dispatch]);

  const getErrorMessage = useCallback(() => {
    if (!forgetPasswordResult.isError) return "";
    const error = forgetPasswordResult.error as Record<string, { message: string }>;
    return error.data.message;
  }, [forgetPasswordResult.error, forgetPasswordResult.isError]);

  const handleOpenLoginModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/login",
      })
    );
  }, [dispatch, router]);

  return (
    <>
      <div
        className={classNames(
          "forgot-password-form max-w-full pt-[30px] pb-[20px] px-5 lg:px-0 m-auto"
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col gap-[30px]">
          <div className="text-left">
            <div className="title-huge text-Label-Primary dark:text-Dark-Label-Primary lg:mt-[9px]">
              Forgot Your Password?
            </div>
            <div className="title-small-m text-Label-Secondary dark:text-Dark-Label-Secondary">
              No Worries, We’ll send you reset instructions.
            </div>
          </div>
          <form className="flex flex-col justify-start items-stretch">
            <div className="flex flex-col mb-[30px] last:mb-0">
              <div className="mb-2 leading-5 last:mb-0">
                <label className="title-small-m text-Label-Primary dark:text-Dark-Label-Primary">
                  {lang["rte/email"]}
                </label>
                <span className="text-Primary-Primary">*</span>
              </div>
              <div className="relative">
                <Input
                  placeholder="Enter your E-mail"
                  className={classNames(
                    "input-md placeholder:text-black/30 w-full",
                    errors.requireEmail || errors.validEmail || errors.notRegisteredEmail
                      ? "input-error"
                      : "input-border"
                  )}
                  maxLength={100}
                  value={authState.email || ""}
                  onChange={handleOnChangeEmail}
                  onEnter={handleOnRetrievePasswordBtnClicked}
                />
              </div>
              {forgetPasswordResult.isError && (
                <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
                  {getErrorMessage()}
                </label>
              )}
              {errors.requireEmail && (
                <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
                  {errors.requireEmail}
                </label>
              )}
              {errors.validEmail && (
                <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
                  {errors.validEmail}
                </label>
              )}
            </div>
            <div>
              <Button
                onClick={handleOnRetrievePasswordBtnClicked}
                type="button"
                className="contained-primary btn-lg w-full font-medium"
              >
                {bLoadingForgotPassword === "pending" && (
                  <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                    <LoadingIcon className="fill-icon animate-spin" />
                  </div>
                )}
                Send link to email
              </Button>
            </div>
            <div className="flex justify-end mt-5">
              <div className="text-Label-Primary dark:text-Dark-Label-Primary title-small-m leading-[14px]">
                Go back to the
                <div
                  className="ml-1 inline-block cursor-pointer select-none title-small-m text-Colors-Blue dark:text-Dark-Colors-Blue underline"
                  onClick={handleOpenLoginModal}
                >
                  Log in
                </div>{" "}
                page.
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
