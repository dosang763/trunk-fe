"use client";

import AppModal from "@/components/base/AppModal";
import LoginForm from "@/components/pages/login/LoginForm";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import { Rock_Salt } from "next/font/google";
import { BaseHTMLAttributes, useEffect, useState } from "react";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

const rockSalt = Rock_Salt({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
  weight: ["400"],
});

export interface ILoginModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    email?: string;
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const LoginModal = ({ container, propsState }: ILoginModalProps) => {
  const { email } = propsState || {};
  const [isLoading] = useState(false);
  const { sanction } = useAppSelector((state) => state.accessibility);
  const isMobile = useWindowResizeMobile(768);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (sanction) {
      // const message = localStorage.getItem(LOCAL_STORAGE_KEYS.message);
      // dispatch(
      //   modalSliceActions.addToQueueAtBegin({
      //     type: "popup/reasons-ban",
      //     propsState: {
      //       reasons: message,
      //     },
      //   })
      // );
    }
  }, [sanction, dispatch]);

  return (
    <AppModal
      container={container}
      onCloseHandler={propsState?.onCloseHandler}
      className={classNames(
        "!p-0",
        "!mx-0 !lg:mx-6",
        "w-full lg:w-[800px]",
        "h-[calc(100vh-60px)] max-h-[calc(100vh-60px)] !pb-[100px] md:!pb-0",
        "lg:max-h-[80vh] lg:h-[auto]",
        "fixed lg:relative",
        "top-[30px] lg:top-0",
        "left-0 lg:left-0",
        "rounded-none lg:!rounded-[20px]",
        "!border-l-0 !border-r-0 lg:!border-l-[1px] lg:!border-r-[1px]"
      )}
      cssBg={isMobile ? "!bg-transparent" : "bg-black/40"}
    >
      <div className="flex w-full items-stretch">
        <div className="w-[350px] bg-cover bg-no-repeat bg-center font-rock hidden lg:flex bg-[url(/images/welcome-login.png)] bg-left bg-white">
          <div
            className={classNames(
              "top-[24px] left-[38px] absolute text-[30px] text-Label-Primary",
              rockSalt.className
            )}
          >
            Welcome!
          </div>
        </div>
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center min-h-[716px] max-h-[calc(100vh-200px)]">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              {/* <LoadingIcon className="fill-icon-dark animate-spin" /> */}
              Loading...
            </div>
          </div>
        ) : (
          <div className="flex-1 flex-col justify-center items-center grow shrink min-h-[716px]">
            <LoginForm
              email={email}
              onConfirmHandler={propsState?.onConfirmHandler}
            />
            {/* {Number(accessPage.accessPage) ? (
              <LoginForm />
            ) : (
              <Image
                width="540px"
                height="600px"
                src={String(accessPage.imageAccessPageOff)}
                alt=""
              />
            )} */}
          </div>
        )}
      </div>
    </AppModal>
  );
};

export default LoginModal;
