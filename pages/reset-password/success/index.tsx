import { useRouter } from "next/router";
import React, { useCallback, useContext } from "react";
import { Button } from "../../../app/components/bases/Button";
import Image from "next/image";
import classNames from "classnames";
import Header from "../../../app/components/commons/Header";
import AppContext from "../../../app/contexts/AppContext";

function ResetPasswordSuccessAnnouncement() {
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const handleOnClickToLogin = useCallback(() => {
    router.push("/login");
  }, [router]);

  return (
    <div className="flex flex-col items-stretch lg:items-center justify-center w-screen min-h-screen lg:p-5 dark:bg-[#0f0f0f]">
      <Header bAlwaysOnTop className="lg:hidden" />
      <div
        className={classNames(
          "grow lg:grow-0 lg:w-[500px] max-w-[100%] rounded-3xl bg-white dark:bg-[#272829]",
          "lg:drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] py-10 px-6 lg:px-16 flex flex-col justify-center items-center lg:m-4",
        )}
      >
        <div>
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/tick-success.svg`}
            alt=""
            width="120px"
            height="120px"
          />
        </div>
        <p className="text-3xl leading-10 text-[#000] dark:text-white mt-9 font-bold text-center">
          {lang["comp/your-pass-has-been-reset"]}
        </p>
        <p className="text-base leading-5 text-[#171717]/50 dark:text-white/50 mt-3">
          {lang["comp/log-in-with-new-pass"]}
        </p>

        <Button
          onClick={handleOnClickToLogin}
          className="contained-primary btn-lg w-[280px] font-bold text-white mt-8"
        >
          {lang["auth/login"]}
        </Button>
      </div>
    </div>
  );
}

export default ResetPasswordSuccessAnnouncement;
