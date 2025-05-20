import { useRouter } from "next/router";
import React, { useCallback, useContext } from "react";
import Image from "next/image";
import Head from "next/head";
import { ArrowBackIcon } from "./icons/ArrowBackIcon";
import AppContext from "../contexts/AppContext";

function ResetPasswordTokenAnnouncement() {
  const router = useRouter();
  const { lang } = useContext(AppContext).state;
  const handleOnLogInBtnClicked = useCallback(() => {
    router.push("/");
  }, [router]);
  return (
    <>
      <div className="flex flex-col items-center justify-center w-screen h-screen p-5 dark:bg-[#0f0f0f]">
        <Head>
          <title>{lang["comp/verification-failed"]}</title>
        </Head>

        <div className="flex flex-col justify-center items-center w-[435px] h-[400px] max-w-[100%] rounded-3xl bg-white drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] py-[42px] px-[20px] sm:px-[60px] mb-[2%] dark:bg-[#272829]">
          <div className="text-center mb-6">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/tick-failed.svg`}
              alt=""
              width="120px"
              height="120px"
            />
          </div>
          <p className="text-h4 leading-10 font-semibold text-black dark:text-white text-center mb-2">
            {lang["comp/the-pass-reset-longer"]}
          </p>
          <div className="text-base text-black/50 dark:text-white/50 text-center mb-7">
            {lang["comp/pls-go-back-retry"]}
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
