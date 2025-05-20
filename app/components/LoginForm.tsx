import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/dist/query";
import classNames from "classnames";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import methods from "validator";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { TObject, TRule } from "../classes/Validator";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useValidator } from "../hooks/useValidator";
import authApi from "../services/query/endpoints/auth";
import { Button } from "./bases/Button";
import { Input } from "./bases/Input";
import SocialLogin from "./commons/SocialLogin";
import CloseEyeIcon from "./icons/CloseEyeIcon";
import EyeIcon from "./icons/EyeIcon";
import LoadingIcon from "./icons/LoadingIcon";

export interface ILoginFormProps {
  hiddenSocial?: boolean;
  className?: string;
}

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
  {
    field: "password",
    type: "requirePassword",
    method: methods.isEmpty,
    when: false,
    message: "This field is required",
  },
];

const LoginForm = (props: ILoginFormProps): React.ReactElement => {
  const dispatch = useAppDispatch();
  const { bLogging, loginError } = useAppSelector((state) => state.auth);
  const [login, { isError, error }] = authApi.useLoginMutation();
  const authState = useAppSelector((state) => state.auth);
  // const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<TObject>({});
  const router = useRouter();
  const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
  const channelLogin = new BroadcastChannel("login_success");

  const [showPassword, setShowPassword] = useState(false);

  const { lang } = useContext(AppContext).state;

  const validator = useValidator(rules);

  const handleOnLogInBtnClicked = useCallback(async () => {
    validator.validate({
      email: authState.email?.trim() || "",
      password,
    });

    if (!validator.valid) {
      setErrors(validator.errors);
      return;
    }

    const resLogin: any = await login({
      email: authState.email?.trim() || "",
      password: password,
      ref: refStorage ? refStorage : "",
    });

    if (resLogin.data?.success) {
      dispatch(authActions.setToken("true"));
      channelLogin.postMessage("Login success!");
    }
  }, [authState.email, login, password, validator, refStorage]);

  const handleOnEmailErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requireEmail"];
    delete e["validEmail"];
    delete e["emailNotMatch"];
    delete e["notRegisteredEmail"];
    setErrors(e);
    dispatch(authActions.setEmail(undefined));
  }, [dispatch, errors]);

  const handleOnPasswordErrorBtnClicked = useCallback(() => {
    const e = { ...errors };
    delete e["requirePassword"];
    delete e["passwordNotMatch"];
    setErrors(e);
    setPassword("");
  }, [errors]);

  const handleOnChangeEmail: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnEmailErrorBtnClicked();
      dispatch(authActions.setEmail(event.target.value));
    },
    [dispatch, handleOnEmailErrorBtnClicked],
  );

  const handleOnChangePassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnPasswordErrorBtnClicked();
      setPassword(event.target.value);
    },
    [handleOnPasswordErrorBtnClicked],
  );

  const handleOnPasswordTypeBtnClicked = useCallback(() => {
    setShowPassword(!showPassword);
  }, [showPassword]);

  const getStatusFromError = useCallback(
    (error: FetchBaseQueryError | SerializedError | undefined): number | undefined => {
      if (!error) return undefined;
      if ("status" in error && typeof error.status === "number") return error.status;
      return undefined;
    },
    [],
  );

  const getMsgFromError = useCallback(
    (error: FetchBaseQueryError | SerializedError | undefined): string | undefined => {
      if (!error) return undefined;
      const errorMsg = error as Record<string, { message: string }>;
      return errorMsg.data.message[0];
    },
    [],
  );

  useEffect(() => {
    const status = getStatusFromError(error);
    const errorMsg = getMsgFromError(error);
    if (isError && status && status === 400) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: errorMsg === "Password wrong!" ? "Incorrect email or password!" : errorMsg || "",
          type: "danger",
        }),
      );
    }
  }, [isError, dispatch, error]);

  useEffect(() => {
    if (bLogging == "rejected" && loginError) {
      setErrors({
        usernameNotMatch: loginError.email || "",
        passwordNotMatch: loginError.password || "",
      });
    }
    return () => {
      setErrors({});
    };
  }, [bLogging, loginError]);

  useEffect(() => {
    return () => {
      dispatch(authActions.setDefaultValue());
    };
  }, [dispatch]);

  const handleSetAuth = useCallback(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.isAuth, "true");
    dispatch(authActions.setToken("true"));

    setTimeout(() => {
      channelLogin.postMessage("Login success!");
      window.close();
    });
  }, []);

  useEffect(() => {
    const { token, error, message } = router.query;
    if (error && message) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.error, JSON.stringify(error));
      localStorage.setItem(LOCAL_STORAGE_KEYS.message, JSON.stringify(message));
      setTimeout(() => {
        window.close();
      });
      return;
    }
    if (token) {
      handleSetAuth();
      return;
    }
  }, [router.query]);

  const renderEmailInput = useCallback(() => {
    return (
      <div className="flex flex-col mb-1 last:mb-0">
        <div className="mb-2 last:mb-0">
          <label className="text-h9 leading-5 text-black/70 dark:text-white/70">
            {lang["auth/email-address"]}
          </label>
          <span className="text-red-500 mb-5">*</span>
        </div>
        <div className="relative">
          <Input
            name="email"
            placeholder="Enter email address"
            className={classNames(
              "input-md placeholder:text-black/30 w-full",
              "w-full pr-10",
              errors.requireEmail || errors.validEmail ? "input-error" : "input-border",
            )}
            value={authState.email || ""}
            maxLength={100}
            onChange={handleOnChangeEmail}
            autoComplete="off"
          />
        </div>
        <label className="text-[#D72E33] text-h9 h-[18px] mt-1">
          {errors.requireEmail || errors.validEmail}
        </label>
      </div>
    );
  }, [lang, errors.requireEmail, errors.validEmail, authState.email, handleOnChangeEmail]);

  const renderPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col mb-4 last:mb-0">
        <div className="mb-2 last:mb-0">
          <label className="text-h9 leading-5 text-black/70 dark:text-white/70">
            {lang["auth/password"]}{" "}
          </label>
          <span className="text-red-500 mb-5">*</span>
        </div>
        <div className="relative">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={classNames(
              "input-md placeholder:text-black/30",
              "w-full pr-10",
              showPassword ? "font-primary" : "font-primary",
              errors.requirePassword || errors.passwordNotMatch
                ? "input-error pr-20"
                : "input-border",
            )}
            value={password}
            maxLength={30}
            onChange={handleOnChangePassword}
            onEnter={handleOnLogInBtnClicked}
            autoComplete="off"
          />
          {!showPassword ? (
            <div
              onClick={handleOnPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3 opacity-50"
            >
              <CloseEyeIcon />
            </div>
          ) : (
            <div
              onClick={handleOnPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon />
            </div>
          )}
        </div>
        <label className="text-h9 text-[#D72E33] h-[18px] mt-1">
          {errors.requirePassword || errors.passwordNotMatch}
        </label>
      </div>
    );
  }, [
    errors.passwordNotMatch,
    errors.requirePassword,
    handleOnChangePassword,
    handleOnLogInBtnClicked,
    handleOnPasswordTypeBtnClicked,
    lang,
    password,
    showPassword,
  ]);

  return (
    <>
      <Head>
        <title>{lang["auth/login"]} - TOO3</title>
      </Head>
      <div className={classNames("w-full px-6 lg:w-login-form lg:px-0", props.className)}>
        <form className="mb-4 last:mb-0 flex flex-col justify-start items-stretch">
          <div className="font-bold text-h2 text-main">TOO3 {lang["auth/login"]}</div>
          <div className="text-black dark:text-white opacity-60 mb-4">
            {lang["auth/please-enter-details"]}
          </div>
          <div className="">
            {renderEmailInput()}
            {renderPasswordInput()}
          </div>

          <div>
            <Button
              onClick={handleOnLogInBtnClicked}
              type="button"
              className="contained-primary btn-lg w-full font-bold text-white mt-4"
            >
              {bLogging === "pending" && (
                <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                  <LoadingIcon className="fill-icon animate-spin" />
                </div>
              )}
              <span>{lang["button/log-in"]}</span>
            </Button>
          </div>
        </form>
        <div className="flex justify-between">
          <div className="text-black/50 dark:text-white/50 text-h9 lg:text-h8">
            {lang["auth/dont-have-an-acc"]}
            <Link href="/register">
              <a className="ml-2 inline-block cursor-pointer select-none text-secondary-3 text-h9 lg:text-h8">
                {lang["button/sign-up"]}
              </a>
            </Link>
          </div>
          <Link href="/forgot-password">
            <a className="self-start cursor-pointer text-secondary-3 text-h9 lg:text-h8">
              {lang["auth/forgot-password"]}{" "}
            </a>
          </Link>
        </div>
        {!props.hiddenSocial && <SocialLogin title={lang["login/title"]} />}
      </div>
    </>
  );
};

export default LoginForm;
