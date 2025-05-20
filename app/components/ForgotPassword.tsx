import Head from "next/head";
import methods from "validator";
import React, { useCallback, useContext, useEffect, useState } from "react";

import { Button } from "../../app/components/bases/Button";
import { Input } from "../../app/components/bases/Input";
import { TObject, TRule } from "../../app/classes/Validator";
import { useValidator } from "../../app/hooks/useValidator";
import classNames from "classnames";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useRouter } from "next/router";
import authApi from "../services/query/endpoints/auth";
import { authActions } from "../features/auth/authSlice";
import LoadingIcon from "./icons/LoadingIcon";
import { ArrowBackIcon } from "./icons/ArrowBackIcon";
import AppContext from "../contexts/AppContext";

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

const ForgotPassword = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const validator = useValidator(rules);
  const [forgotPassword, forgetPasswordResult] = authApi.useForgotPasswordMutation();
  const authState = useAppSelector((state) => state.auth);

  const { bLoadingForgotPassword, forgotPasswordErrors } = useAppSelector((state) => state.auth);

  const { lang } = useContext(AppContext).state;

  // const [email, setEmail] = useState<string>("");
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
    // setEmail("");
    dispatch(authActions.setEmail(undefined));
  }, [dispatch, errors]);

  const handleOnChangeEmail: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnEmailErrorBtnClicked();
      // setEmail(event.target.value);
      dispatch(authActions.setEmail(event.target.value));

      forgetPasswordResult.reset();
    },
    [dispatch, forgetPasswordResult, handleOnEmailErrorBtnClicked],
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
    if (forgetPasswordResult.isSuccess) {
      router.push("/resend-password");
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

  return (
    <>
      <Head>
        <title>Forgot password</title>
      </Head>

      <div
        className={classNames(
          "w-full px-6 lg:w-[550px] max-w-[100%] h-[480px] rounded-3xl bg-white dark:bg-[#0f0f0f]",
          "lg:drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] py-[50px] lg:px-[60px] mb-[2%]",
        )}
      >
        <div className="font-bold text-h2 text-main text-left mb-9">
          {lang["auth/password-help"]}
        </div>
        <div className="text-base leading-5 mb-4 text-left dark:text-gray-6">
          {lang["auth/password-help-details"]}
        </div>
        <div className="mt-5 mb-8">
          <div className="flex flex-col">
            <div className="relative mt-1">
              <Input
                placeholder="Enter email address"
                className={classNames(
                  "input-md mt-1 placeholder:text-[#171717]/30 w-full",
                  errors.requireEmail || errors.validEmail || errors.notRegisteredEmail
                    ? "input-error"
                    : "input-border",
                )}
                maxLength={100}
                value={authState.email || ""}
                onChange={handleOnChangeEmail}
                onEnter={handleOnRetrievePasswordBtnClicked}
              />
            </div>
            {forgetPasswordResult.isError && (
              <label className="text-h9 leading-[18px] text-[#D72E33] pt-1">
                {getErrorMessage()}
              </label>
            )}
            {errors.requireEmail && (
              <label className="text-h9 leading-[18px] text-[#D72E33] pt-1">
                {errors.requireEmail}
              </label>
            )}
            {errors.validEmail && (
              <label className="text-h9 leading-[18px] text-[#D72E33] pt-1">
                {errors.validEmail}
              </label>
            )}
          </div>
        </div>
        <div>
          <Button
            onClick={handleOnRetrievePasswordBtnClicked}
            className="contained-primary btn-lg w-full font-bold text-white mb-8"
          >
            {bLoadingForgotPassword === "pending" && (
              <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4">
                <LoadingIcon className="fill-icon animate-spin" />
              </div>
            )}
            {lang["button/submit"]}
          </Button>
        </div>
        <Link href="/login">
          <a className="flex flex-row text-h9 leading-5 text-[#00A0F2] cursor-pointer">
            <div className="flex items-center mr-3">
              <ArrowBackIcon />
            </div>
            {lang["button/back-to-login"]}
          </a>
        </Link>
      </div>
    </>
  );
};

export default ForgotPassword;
