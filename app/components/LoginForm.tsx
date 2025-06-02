import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/dist/query";
import classNames from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import methods from "validator";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { TObject, TRule } from "../classes/Validator";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import { modalSliceActions } from "../features/modal/modal";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useValidator } from "../hooks/useValidator";
import authApi from "../services/query/endpoints/auth";
import { Button } from "./bases/Button";
import CheckBox from "./bases/CheckBox";
import { Input } from "./bases/Input";
import SocialLogin from "./commons/SocialLogin";
import CloseEyeIcon from "./icons/CloseEyeIcon";
import EyeIcon from "./icons/EyeIcon";
import LoadingIcon from "./icons/LoadingIcon";
import { TermsAgreement } from "./TermsAgreement";
import TitleForm from "./TitleForm";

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
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<TObject>({});
  const router = useRouter();
  const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
  const channelLogin = new BroadcastChannel("login_success");
  const [keepMe, setKeepMe] = useState<boolean>(false);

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

    if (resLogin.data?.statusCode === 201) {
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
    [dispatch, handleOnEmailErrorBtnClicked]
  );

  const handleOnChangePassword: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      handleOnPasswordErrorBtnClicked();
      setPassword(event.target.value);
    },
    [handleOnPasswordErrorBtnClicked]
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
    []
  );

  const getMsgFromError = useCallback(
    (error: FetchBaseQueryError | SerializedError | undefined): string | undefined => {
      if (!error) return undefined;
      const errorMsg = error as Record<string, { message: string }>;
      return errorMsg.data.message[0];
    },
    []
  );

  useEffect(() => {
    const status = getStatusFromError(error);
    const errorMsg = getMsgFromError(error);
    if (isError && status && status === 400) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: errorMsg === "Password wrong!" ? "Incorrect email or password!" : errorMsg || "",
          type: "danger",
        })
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
      <div className="flex flex-col mb-5 last:mb-0">
        <div className="mb-2 leading-5 last:mb-0">
          <label className="title-small-m text-Label-Primary dark:text-Dark-Label-Primary">
            {lang["rte/email"]}
          </label>
          <span className="text-Primary-Primary">*</span>
        </div>
        <div className="relative">
          <Input
            name="email"
            placeholder="Enter email address"
            className={classNames(
              "input-md placeholder:text-black/30 w-full",
              "w-full pr-10",
              errors.requireEmail || errors.validEmail ? "input-error" : "input-border"
            )}
            value={authState.email || ""}
            maxLength={100}
            onChange={handleOnChangeEmail}
            autoComplete="off"
          />
        </div>
        {(errors.requireEmail || errors.validEmail) && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {errors.requireEmail || errors.validEmail}
          </label>
        )}
      </div>
    );
  }, [lang, errors.requireEmail, errors.validEmail, authState.email, handleOnChangeEmail]);

  const renderPasswordInput = useCallback(() => {
    return (
      <div className="flex flex-col mb-5 last:mb-0">
        <div className="mb-2 leading-5 last:mb-0">
          <label className="title-small-m text-Label-Primary dark:text-Dark-Label-Primary">
            {lang["auth/password"]}{" "}
          </label>
          <span className="text-Primary-Primary">*</span>
        </div>
        <div className="relative">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={classNames(
              "input-md placeholder:text-Label-Secondary dark:placeholder:text-Dark-Label-Secondary",
              "w-full pr-10",
              showPassword ? "font-primary" : "font-primary",
              errors.requirePassword || errors.passwordNotMatch
                ? "input-error pr-20"
                : "input-border"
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
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 ml-3"
            >
              <CloseEyeIcon className="fill-Inputs-Placeholder-Text dark:fill-Dark-Inputs-Placeholder-Text" />
            </div>
          ) : (
            <div
              onClick={handleOnPasswordTypeBtnClicked}
              className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-3 ml-3"
            >
              <EyeIcon className="fill-Inputs-Placeholder-Text dark:fill-Dark-Inputs-Placeholder-Text" />
            </div>
          )}
        </div>
        {(errors.requirePassword || errors.passwordNotMatch) && (
          <label className="text-h9 text-State-Error leading-[18px] mt-[5px]">
            {errors.requirePassword || errors.passwordNotMatch}
          </label>
        )}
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

  const handleOpenSignUpModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/sign-up",
      })
    );
  }, [dispatch, router]);

  const handleOpenForgotPasswordModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/forgot-password",
      })
    );
  }, [dispatch, router]);

  return (
    <>
      <div
        className={classNames(
          "login-form max-w-full pt-[50px] pb-[20px] px-5 lg:px-0 m-auto",
          props.className
        )}
      >
        <div className="max-w-full lg:max-w-[400px] w-full m-auto flex flex-col gap-[50px]">
          <div className="title-huge text-Label-Primary dark:text-Dark-Label-Primary text-center lg:mt-[9px]">
            {lang["auth/login"]}
          </div>

          <SocialLogin />
          <form className="flex flex-col justify-start items-stretch">
            <TitleForm title={`${lang["auth/title-login"]}`} />
            {renderEmailInput()}
            {renderPasswordInput()}
            <CheckBox
              onClick={() => setKeepMe(!keepMe)}
              checked={keepMe}
              groupClassName={{
                checkClassName: "!bg-Primary-Primary w-[28px] h-[28px]",
                boxClassName: "w-[28px] h-[28px]",
              }}
            >
              Keep me logged in
            </CheckBox>
            <Button
              onClick={handleOnLogInBtnClicked}
              type="button"
              className="contained-primary btn-lg w-full font-medium mt-[30px]"
            >
              {bLogging === "pending" && (
                <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                  <LoadingIcon className="fill-icon animate-spin" />
                </div>
              )}
              <span>{lang["button/log-in-now"]}</span>
            </Button>

            <div className="flex justify-between mt-5 mb-[15px]">
              <div className="text-Label-Secondary dark:text-Dark-Label-Secondary title-small-m leading-5">
                Not a member yet?
                {/* <Link href="/register"> */}
                <div
                  className="ml-1 inline-block cursor-pointer select-none title-small-b text-State-Positive underline"
                  onClick={handleOpenSignUpModal}
                >
                  {lang["button/sign-up"]}
                </div>
                {/* </Link> */}
              </div>
              <div
                className="cursor-pointer select-none title-small-b text-State-Positive leading-5 underline"
                onClick={handleOpenForgotPasswordModal}
              >
                Forgot Your Password?
              </div>
            </div>
            <TermsAgreement />
          </form>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
