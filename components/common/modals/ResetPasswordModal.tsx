"use client";

import AppModal from "@/components/base/AppModal";
import ResetPasswordForm from "@/components/pages/login/ResetPasswordForm";
import classNames from "classnames";
import { Rock_Salt } from "next/font/google";
import { BaseHTMLAttributes, useState } from "react";

const rockSalt = Rock_Salt({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
  weight: ["400"],
});

export interface IResetPasswordModalProps
  extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    token: string;
    email: string;
  };
}

const ResetPasswordModal = ({
  container,
  propsState: { token, email },
}: IResetPasswordModalProps) => {
  const [isLoading] = useState(false);
  return (
    <AppModal
      container={container}
      className={classNames(
        "!p-0",
        "!mx-0 !lg:mx-6",
        "w-full lg:w-[800px]",
        "h-[calc(100vh-60px)] max-h-[calc(100vh-60px)]",
        "lg:max-h-[80vh] lg:h-[auto]",
        "absolute lg:relative",
        "top-[30px] lg:top-0",
        "left-0 lg:left-0",
        "rounded-none lg:rounded-[20px]",
      )}
    >
      <div className="flex w-full h-full items-stretch">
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
          <div className="flex flex-1 items-center justify-center]">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              Loading...
            </div>
          </div>
        ) : (
          <div className="flex-1 flex-col justify-center items-center grow shrink">
            <ResetPasswordForm token={token} email={email} />
          </div>
        )}
      </div>
    </AppModal>
  );
};

export default ResetPasswordModal;
