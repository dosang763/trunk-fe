import Head from "next/head";
import { useRouter } from "next/router";
import Image from "next/image";
import Header from "./commons/Header";
import classNames from "classnames";
import { useContext } from "react";
import AppContext from "../contexts/AppContext";

const ResendPassword = () => {
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const handleOnRetrievePasswordBtnClicked = () => {
    router.push("/forgot-password");
  };

  return (
    <div className="flex flex-col items-stretch lg:items-center justify-center w-screen min-h-screen lg:p-5 dark:bg-[#0f0f0f]">
      <Head>
        <title>{lang["comp/reset-password"]}</title>
      </Head>
      <Header bAlwaysOnTop className="lg:hidden" />

      <div
        className={classNames(
          "grow lg:grow-0 flex flex-col justify-center items-center lg:w-[508px] max-w-[100%] rounded-3xl",
          "bg-white dark:bg-[#272829] lg:drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] py-[42px] lg:px-10 px-6 mb-[2%]",
        )}
      >
        <Image
          src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/email-verify.svg`}
          alt=""
          width="120px"
          height="120px"
        />

        <p className="text-3xl leading-10 font-bold text-black dark:text-white text-center mt-9 mb-4">
          {lang["comp/we-have-sent-email"]}{" "}
          <span className="whitespace-nowrap">{lang["comp/reset-pass"]}</span>.{" "}
          <span className="whitespace-nowrap">{lang["comp/please-check-it"]}</span>
        </p>
        <p className="text-base leading-5 text-black/50 dark:text-white/50 text-center mb-3">
          {lang["comp/this-mail-maybe"]}
        </p>
        <p className="text-base leading-5 text-black/50 dark:text-white/50 text-center">
          {lang["comp/havent-received"]}{" "}
          <span
            className="text-secondary-3 decoration-[#5796EA] cursor-pointer font-semibold"
            onClick={handleOnRetrievePasswordBtnClicked}
          >
            {lang["comp/resend-link"]}
          </span>
        </p>
      </div>
    </div>
  );
};

export default ResendPassword;
