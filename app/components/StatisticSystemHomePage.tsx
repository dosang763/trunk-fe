import classNames from "classnames";
import Image from "next/image";
import React, { useCallback, useContext, useEffect, useState } from "react";
import AppContext from "../contexts/AppContext";
import authApi from "../services/query/endpoints/auth";
import { formatIntBalance } from "../utils/format";
import Social from "./commons/Social";
import TotalUserIcon from "./icons/TotalUserIcon";

interface Props {
  className?: string;
}

const StatisticSystemHomePage = ({ className }: Props) => {
  const { lang } = useContext(AppContext).state;

  const [statisticData, setStatisticData] = useState({
    totalUser: 0,
    totalAccessLogin: 0,
  });

  const { data, isSuccess } = authApi.useStatisticSystemQuery(undefined);

  const ruleShowData = useCallback((num: number) => {
    if (num < 10_000) {
      return num;
    }
    return Math.floor(num / 10_000) * 10_000;
  }, []);

  const calculateNumber = useCallback((num: number, target: number) => {
    if (target < 1000) return 1;

    const plus = Math.ceil(Math.random() * Math.floor(target / 1000));
    if (num + plus > target) {
      return 1;
    }
    return plus;
  }, []);

  useEffect(() => {
    if (isSuccess && data) {
      const { totalAccessLogin, totalUser } = {
        totalAccessLogin: ruleShowData(data.data.totalAccessLogin),
        totalUser: ruleShowData(data.data.totalUser),
      };
      const intervalId = setInterval(() => {
        if (statisticData.totalAccessLogin < totalAccessLogin) {
          setStatisticData((pre) => ({
            ...pre,
            totalAccessLogin:
              pre.totalAccessLogin + calculateNumber(pre.totalAccessLogin, totalAccessLogin),
          }));
        }
        if (statisticData.totalUser < totalUser) {
          setStatisticData((pre) => ({
            ...pre,
            totalUser: pre.totalUser + calculateNumber(pre.totalUser, totalUser),
          }));
        }
      }, 1);
      return () => clearInterval(intervalId);
    }
  }, [
    calculateNumber,
    data,
    isSuccess,
    ruleShowData,
    statisticData.totalAccessLogin,
    statisticData.totalUser,
  ]);

  return (
    <div
      className={classNames(
        "self-stretch lg:self-center w-full px-6 py-16 lg:py-0 lg:w-[500px]",
        "select-none",
        className,
      )}
    >
      <div className="text-[90px] leading-[91px] text-black dark:text-white font-extrabold">
        TOO3
      </div>
      <div className="mt-3 text-black/50 dark:text-white text-h7">{lang["home/introduce"]}</div>
      <div className="lg:hidden my-12 w-full flex justify-center">
        <Image
          src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/backgrounds/home-page-01.png`}
          alt="Welcome to Toomics"
          width="773px"
          height="658px"
        />
      </div>
      <div
        className={classNames(
          "lg:p-6 lg:pl-0",
          "flex flex-col lg:flex-row items-stretch lg:items-center w-full lg:w-fit mt-8 gap-6 lg:gap-5",
        )}
      >
        <div className="p-8 bg-white dark:bg-[#272829] transition-colors lg:shadow-lg rounded-2xl grow lg:grow-0 lg:min-w-[230px]">
          <TotalUserIcon />
          <div className="mt-4 text-black dark:text-white text-h4 font-semibold">
            {`${formatIntBalance(statisticData.totalUser)} ${
              statisticData.totalUser > 10_000 ? "+" : ""
            }`}
          </div>
          <div className="mt-1 text-black/50 dark:text-white/50 text-base leading-6">
            {lang["home/totaluser"]}
          </div>
        </div>
        <div className="p-8 bg-white dark:bg-[#272829] transition-colors lg:shadow-lg rounded-2xl grow lg:grow-0 lg:min-w-[230px]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/mau.svg`}
            alt=""
            width="34px"
            height="34px"
          />
          <div className="mt-4 text-black dark:text-white text-h4 font-semibold">
            {`${formatIntBalance(statisticData.totalAccessLogin)}${
              statisticData.totalAccessLogin > 10_000 ? "+" : ""
            }`}
          </div>
          <div className="mt-1 text-black/50 dark:text-white/50 text-base leading-6">MAU</div>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex w-full">
          <div className="text-black dark:text-white opacity-30 mt-[90px] mb-8 mr-2">
            {lang["home/social"]}
          </div>
          <div className="grow lg:w-[150px] h-[1px] bg-black dark:bg-white opacity-10 mt-[104px]"></div>
        </div>
        <Social />
      </div>
    </div>
  );
};

export default StatisticSystemHomePage;
