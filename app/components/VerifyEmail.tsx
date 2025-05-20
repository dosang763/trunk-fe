import Head from "next/head";
import { useRouter } from "next/router";
import Image from "next/image";
import { useCallback, useContext, useEffect, useState } from "react";
import { useAppDispatch } from "../hooks/common";
import { authActions } from "../features/auth/authSlice";
import authApi from "../services/query/endpoints/auth";
import classNames from "classnames";
import Header from "./commons/Header";
import AppContext from "../contexts/AppContext";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { Button } from "./bases/Button";

type Props = {
  token: string | string[] | undefined;
};

const VerifyEmailPage = (props: Props) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [verifyEmail, verifyEmailResult] = authApi.useLazyVerifyEmailQuery();
  const { lang } = useContext(AppContext).state;
  const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);

  const [accessToken, setAccessToken] = useState<string | null>(null);

  const channelLogin = new BroadcastChannel("login_success");

  const handleOnBackToNFTPageBtnClicked = useCallback(() => {
    router.push("/");
    if (accessToken) {
      dispatch(authActions.setToken("true"));
      window && window.localStorage.setItem(LOCAL_STORAGE_KEYS.isAuth, "true");
      channelLogin.postMessage("Login success!");
    }
  }, [router, dispatch, accessToken]);

  useEffect(() => {
    dispatch(authActions.verifyEmailToken());
    // dispatch(authAsyncActions.fetchResetPasswordToken(props.token as string));
  }, [dispatch, props.token]);

  useEffect(() => {
    (async () => {
      const { token } = props;
      if (typeof token !== "string" || !token) {
        return;
      }

      const res = await verifyEmail({ token, ref: refStorage ? refStorage : "" });
      if (res?.data?.data.accessToken) {
        setAccessToken(res?.data?.data.accessToken);
      }
    })();
  }, []);

  useEffect(() => {
    if (verifyEmailResult.isError) {
      router.push("/expired");
    }
  }, [router, verifyEmailResult.isError]);

  return verifyEmailResult.isSuccess ? (
    <div className="flex flex-col items-stretch lg:items-center justify-center w-screen min-h-screen lg:p-5 dark:bg-[#0f0f0f]">
      <Head>
        <title>{lang["comp/verify-success"]}</title>
      </Head>

      <Header bAlwaysOnTop className="lg:hidden" />

      <div
        className={classNames(
          "grow lg:grow-0 flex flex-col justify-center items-center lg:w-[435px] h-[375px] max-w-[100%] rounded-3xl",
          "bg-white dark:bg-[#272829] lg:drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] py-[42px] lg:px-[76px] px-6 mb-[2%]",
        )}
      >
        <div className="text-center mb-9">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/tick-success.svg`}
            alt=""
            width="120px"
            height="120px"
          />
        </div>
        <p className="text-h4 leading-10 font-semibold text-black dark:text-white text-center mb-9">
          {lang["comp/verify-success-ful"]}
        </p>

        <Button
          onClick={handleOnBackToNFTPageBtnClicked}
          className="btn-primary w-full text-[16px] !leading-[22px] font-[600] py-[11px] rounded-[10px]"
        >
          {lang["button/ok"]}
        </Button>
      </div>
    </div>
  ) : null;
};

export default VerifyEmailPage;
