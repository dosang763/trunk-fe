import React, { useCallback, useContext } from "react";
import { NextPage } from "next";
import { useRouter } from "next/router";
import Image from "next/image";
import { ArrowBackIcon } from "../app/components/icons/ArrowBackIcon";
import classNames from "classnames";
import Header from "../app/components/commons/Header";
import AppContext from "../app/contexts/AppContext";

const ExpiredPage: NextPage = () => {
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const handleBackToPage = useCallback(() => {
    router.push("/");
  }, [router]);
  return (
    <div className="flex flex-col items-stretch lg:items-center justify-center w-screen min-h-screen lg:p-5 dark:bg-[#0f0f0f]">
      <Header bAlwaysOnTop className="lg:hidden" />
      <div
        className={classNames(
          "grow lg:grow-0 px-6 lg:px-[64px] lg:w-[435px] height-[447px] max-w-[100%] text-center rounded-3xl bg-white dark:bg-[#272829]",
          "lg:drop-shadow-[0_4px_40px_rgba(0,0,0,0.1)] pt-9 pb-12 flex flex-col justify-center items-center",
        )}
      >
        <div className="w-[186px]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/tick-failed.svg`}
            alt=""
            width="120px"
            height="120px"
          />
        </div>
        <p className="text-h4 leading-9 text-black dark:text-white mt-4 font-semibold">
          {lang["comp/verify-is"]}{" "}
          <span className="whitespace-nowrap">{lang["comp/no-longer-available"]}</span>.
        </p>
        <p className="text-base leading-9 text-black/50 dark:text-white/50 mt-4 mb-9">
          {lang["comp/retry-signing"]}
        </p>

        <div
          onClick={handleBackToPage}
          className="flex text-secondary-3 font-semibold cursor-pointer"
        >
          <div className="flex mr-[10px] items-center w-icon-sm h-icon-sm grow-0 shrink-0">
            <ArrowBackIcon />
          </div>
          {lang["comp/back-toon-page"]}
        </div>
      </div>
    </div>
  );
};
export default ExpiredPage;
