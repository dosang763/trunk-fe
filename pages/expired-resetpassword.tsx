import classNames from "classnames";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useContext } from "react";
import Header from "../app/components/commons/Header";
import { ArrowBackIcon } from "../app/components/icons/ArrowBackIcon";
import AppContext from "../app/contexts/AppContext";

function ResetPasswordTokenAnnouncement() {
  const router = useRouter();
  const handleOnLogInBtnClicked = useCallback(() => {
    router.push("/");
  }, [router]);
  const { lang } = useContext(AppContext).state;
  return (
    <>
      <div className="flex flex-col items-stretch lg:items-center justify-center w-screen min-h-screen lg:p-5 dark:bg-[#0f0f0f]">
        <Head>
          <title>{lang["comp/verification-failed"]}</title>
        </Head>
        <Header bAlwaysOnTop className="lg:hidden" />

        <div
          className={classNames(
            "grow lg:grow-0 flex flex-col justify-center items-center lg:w-[435px] h-[375px]",
            "max-w-[100%] rounded-3xl bg-white dark:bg-[#272829] lg:drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] py-[42px] px-6 lg:px-[76px] mb-[2%]",
          )}
        >
          <div className="text-center mb-9">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/tick-failed.svg`}
              alt=""
              width="120px"
              height="120px"
            />
          </div>
          <p className="text-h4 leading-10 font-semibold text-black dark:text-white text-center mb-2">
            {lang["comp/the-pass-reset"]}{" "}
            <span className="whitespace-nowrap">{lang["comp/no-longer-available"]}</span>.
          </p>
          <div className="text-base text-black/50 dark:text-white/50 text-center mb-9">
            {lang["comp/pls-resetting-pass"]}
          </div>

          <div
            onClick={handleOnLogInBtnClicked}
            className="flex text-secondary-3 font-semibold cursor-pointer"
          >
            <div className="flex mr-[10px] items-center ">
              <ArrowBackIcon />
            </div>
            {lang["comp/back-toon-page"]}
          </div>
        </div>
      </div>
    </>
  );
}

export default ResetPasswordTokenAnnouncement;
