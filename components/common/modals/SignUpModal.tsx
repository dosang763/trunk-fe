"use client";

import { BaseHTMLAttributes, useState } from "react";
import classNames from "classnames";
import AppModal from "@/components/base/AppModal";
import { RegisterForm } from "@/components/pages/login/RegisterForm";
import { Rock_Salt } from "next/font/google";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

const rockSalt = Rock_Salt({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
  weight: ["400"],
});

export interface ISignUpModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const SignUpModal = ({ container, propsState }: ISignUpModalProps) => {
  const [isLoading] = useState(false);
  const isMobile = useWindowResizeMobile(768);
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
        "overflow-y-auto",
        "!border-l-0 !border-r-0 lg:!border-l-[1px] lg:!border-r-[1px]"
      )}
      cssBg={isMobile ? "!bg-transparent" : "bg-black/40"}
    >
      <div className="flex w-full items-stretch">
        <div className="w-[350px] bg-cover bg-no-repeat bg-center font-rock hidden lg:flex bg-[url(/images/sign-up-banner.png)] bg-right-top bg-size-[69%] bg-white lg:rounded-l-[20px]">
          <div
            className={classNames(
              "top-[27px] left-[28px] absolute text-[22px] text-Label-Primary",
              rockSalt.className
            )}
          >
            Welcome!
          </div>
        </div>
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center min-h-[716px] max-h-[calc(100vh-200px)]">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              Loading...
            </div>
          </div>
        ) : (
          <div className="flex-1 flex-col justify-center items-center grow shrink  min-h-[716px]">
            <RegisterForm />
          </div>
        )}
      </div>
    </AppModal>
  );
};

export default SignUpModal;
