import classNames from "classnames";
import React, { useContext, useEffect, useState } from "react";
import { useAppSelector } from "../hooks/common";
import { formatWidth } from "../utils/format";
import AppContext from "../contexts/AppContext";
import characterApi from "../services/query/endpoints/character";
import { getTokenName } from "../utils/common";
import Rarity from "./commons/Rarity";
import ArrowSliderIcon from "./icons/ArrowSliderIcon";
import ArrowLeftCharacterIcon from "./icons/ArrowLeftCharacterIcon";
import { Button } from "./bases/Button";
import { TActiveCharacterDetail, TCharacterCollection } from "../classes/Character";
import { useRouter } from "next/router";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import ArrowUpIcon from "./icons/ArrowUpIcon";
import userApi from "../services/query/endpoints/user";
import { ROUTER } from "../constants/route";
import LoadingIcon from "./icons/LoadingIcon";
type Props = {
  className?: string;
};

const ReadToEarnCharacterWebtoon = ({ className }: Props) => {
  const { earningProcess } = useAppSelector((state) => state.readToEarn);
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const [isMobile] = useWindowResizeMobile(1024);
  const [getCharacterList, { isLoading: isLoading1 }] =
    characterApi.useLazyGetCharacterListReadToEarnQuery();
  const [getActiveCharacter, { isLoading: isLoading2 }] =
    characterApi.useLazyGetActiveCharacterDetailQuery({});
  const [getEarningProcess] = userApi.useLazyGetUserEarningProcessQuery();
  const [activeCharacter] = characterApi.useActiveCharacterMutation();
  const [indexCharacter, setIndexCharacter] = useState(-1);
  const router = useRouter();
  const [characterList, setCharacterList] = useState<TCharacterCollection[]>([]);
  const [activeCharacterDetail, setActiveCharacterDetail] = useState<TActiveCharacterDetail>();
  const [showEne, setShowEne] = useState<boolean>(false);

  const isLoading = isLoading1 || isLoading2;

  useEffect(() => {
    getCharacterList({
      page: 1,
      limit: 100,
    }).then((res: any) => {
      if (res.data) {
        setCharacterList(res?.data?.data.filter((e: any) => e.nft.status === "none"));
      }
    });
    getActiveCharacter({}).then((res: any) => {
      if (res.data) {
        setActiveCharacterDetail(res?.data?.data);
      }
    });
  }, []);

  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  useEffect(() => {
    if (activeCharacterDetail) {
      setIndexCharacter(characterList.findIndex((item) => item.id === activeCharacterDetail.id));

      if (!characterList.length) return;
      getEarningProcess(activeCharacterDetail.id);
    }
  }, [activeCharacterDetail, characterList, getEarningProcess]);

  const { lang } = useContext(AppContext).state;

  const handlePreviousCharacter = async () => {
    if (indexCharacter < 1) return;
    setIndexCharacter(indexCharacter - 1);
    await activeCharacter(characterList[indexCharacter - 1].id);
    getEarningProcess(characterList[indexCharacter - 1].id);
  };

  const handleNextCharacter = async () => {
    if (indexCharacter === characterList.length - 1) return;
    setIndexCharacter(indexCharacter + 1);
    await activeCharacter(characterList[indexCharacter + 1].id);
    getEarningProcess(characterList[indexCharacter + 1].id);
  };

  return (
    <>
      {!!characterList.length && (
        <div className="dark:bg-[rgba(35,35,35,1)]">
          <div className="container max-w-7xl mx-auto px-[20px] py-[10px] 2xl:py-[20px] 2xl:px-10">
            {isMobile && (
              <>
                {isLoading ? (
                  <div className="flex justify-center items-center">
                    <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                      <LoadingIcon className="fill-icon-dark dark:fill-icon animate-spin" />
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div className="font-semibold text-[18px] text-black/90 dark:text-white/90">
                      ENE Summary
                    </div>
                    <div className="flex gap-[5px]">
                      <img
                        onClick={() => router.push(ROUTER.MY_CHARACTERS)}
                        alt=""
                        src={characterList[indexCharacter]?.nft?.thumbnailUrl}
                        className="max-h-[33px] max-w-[37px] rounded-[6px]"
                      />
                      <div className="flex items-center text-[20px] leading-[20px] font-semibold text-black lg:text-black dark:text-[#FFFFFFE5]">
                        {`#${characterList[indexCharacter]?.nft?.id}`}
                      </div>
                      <div>
                        <Button
                          onClick={() => setShowEne(!showEne)}
                          className="border-[1px] w-full border-black/20 dark:border-[#4E5156] dark:text-[#898989] text-[#555555] !py-[14px] !px-[15px] text-[14px] !leading-[18px] !rounded-[8px]"
                        >
                          <ArrowUpIcon
                            className={`w-[8px] h-[5px] fill-black/70 dark:fill-white/70  transition-transform duration-300 ${
                              showEne ? "" : "rotate-180"
                            }`}
                            stroke={
                              accessibilityState.theme === "dark"
                                ? "rgba(255,255,255,0.7)"
                                : "rgba(0,0,0,0.7)"
                            }
                            strokeWidth={2}
                          />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            {(showEne || !isMobile) && (
              <div className={showEne ? "mt-[10px]" : ""}>
                <div className="flex justify-between dark:border-white/10 border-[#0000001A] p-[20px] lg:p-0 lg:border-0 border-t-[1px] border-l-[1px] border-r-[1px] rounded-t-[10px]">
                  {isLoading ? (
                    <div className="flex justify-center items-center w-full">
                      <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                        <LoadingIcon className="fill-icon-dark dark:fill-icon animate-spin" />
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`flex items-center w-full lg:w-auto ${
                        characterList.length > 1 ? "justify-between" : "justify-center"
                      }`}
                    >
                      {characterList.length > 1 && (
                        <div onClick={handlePreviousCharacter}>
                          <ArrowLeftCharacterIcon
                            className={`${
                              indexCharacter === 0
                                ? "cursor-not-allowed fill-black/30 dark:fill-white/30"
                                : "fill-black dark:fill-white"
                            } w-[9px] h-[16px]`}
                          />
                        </div>
                      )}
                      <div className={`flex ${characterList.length > 1 ? "lg:px-[20px]" : ""}`}>
                        <div>
                          <img
                            alt=""
                            src={characterList[indexCharacter]?.nft?.thumbnailUrl}
                            className="max-h-[48px] max-w-[55px] lg:max-h-[46px] lg:max-w-[50px] rounded-[6px]"
                          />
                        </div>
                        <div className="lg:flex">
                          <div className="flex pb-[5px] lg:pb-0 items-center text-[20px] leading-[20px] lg:text-[24px] lg:leading-[24px] font-semibold text-black lg:text-black dark:text-[#FFFFFFE5] pl-[20px]">
                            {`#${characterList[indexCharacter]?.nft?.id}`}
                          </div>
                          <div className="flex items-center pl-[20px] gap-[5px]">
                            <div
                              className={classNames(
                                "rounded-[999px] py-[6px] px-[10px] lg:py-[9.5px] lg:px-[20px] text-[12px] lg:text-[14px] leading-[14px] w-fit dark:bg-[#FFFFFF1A] dark:text-white",
                                "bg-[#0000000F] lg:bg-[#0000000F] text-black font-bold flex items-center",
                              )}
                            >
                              Lvl {characterList[indexCharacter]?.level}
                            </div>

                            <Rarity
                              customTextInside="!text-[12px] !leading-[12px] lg:!text-[14px] lg:!leading-[14px]"
                              customClass="!px-[10px] !py-[3px] lg:!px-[15px] lg:!py-[6px] flex items-center"
                              type={characterList[indexCharacter]?.rarity || ""}
                              bigIcon={true}
                            />
                          </div>
                        </div>
                      </div>
                      {characterList.length > 1 && (
                        <div onClick={handleNextCharacter}>
                          <ArrowSliderIcon
                            className={`${
                              indexCharacter === characterList.length - 1
                                ? "cursor-not-allowed fill-black/30 dark:fill-white/30"
                                : "fill-black dark:fill-white"
                            } w-[9px] h-[16px]`}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {!isMobile && (
                    <div className="flex items-center gap-5">
                      <div className="min-w-[130px]">
                        <div className="flex flex-row justify-start items-center text-h9">
                          <div className="text-black dark:text-white text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] font-[600] pr-2">
                            {lang["rte/earning"]}:
                          </div>
                          <div className="flex flex-row items-center text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] text-black/30 dark:text-white gap-3">
                            <div>
                              <span className="text-black font-semibold dark:text-white">
                                {parseFloat(earningProcess.totalEarning.toString())}
                              </span>
                              <span className="dark:text-white/40 font-semibold">
                                /{parseFloat(earningProcess.maxEarningPerDay.toString())}
                                &nbsp;
                                {getTokenName(earningProcess.tokenType)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[5px] rounded-3xl relative mt-[10px]">
                          <div
                            className="absolute h-[5px] rounded-3xl bg-gradient-to-l from-[#E42D25] to-[#A52222] w-0 max-w-full transition-[width] duration-500"
                            style={{
                              width: `${formatWidth(
                                parseFloat(earningProcess.totalEarning.toString()),
                                parseFloat(earningProcess.maxEarningPerDay.toString()),
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="min-w-[130px]">
                        <div className="flex flex-row justify-start items-center text-h9">
                          <div className="text-black dark:text-white text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] font-[600] pr-2">
                            {lang["rte/hp"]}:
                          </div>
                          <div className="flex flex-row items-center text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] text-black/30 dark:text-white gap-3">
                            <div>
                              <span className="text-black dark:text-white font-semibold">
                                {Number(userProfile?.hp)}
                              </span>
                              <span className="dark:text-white/40 font-semibold">/100</span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[5px] rounded-3xl relative mt-[10px]">
                          {userProfile && (
                            <div
                              className="absolute h-[5px] rounded-3xl bg-gradient-to-l from-black/60 to-black/60 dark:from-white/60 dark:to-white/60 w-0 transition-[width] duration-500"
                              style={{
                                width: `${formatWidth(Number(userProfile?.hp) as number, 100)}%`,
                              }}
                            />
                          )}
                        </div>
                      </div>
                      <div className="min-w-[130px]">
                        <div className="flex flex-row justify-start items-center text-h9">
                          <div className="text-black dark:text-white text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] font-[600] pr-2">
                            {lang["rte/stamina"]}:
                          </div>
                          <div className="flex flex-row items-center text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] text-black/30 dark:text-white gap-3">
                            <div>
                              <span className="text-black dark:text-white font-semibold">
                                {userProfile &&
                                  Number(parseFloat(userProfile?.stamina?.toString()) || 0)}
                              </span>
                              <span className="dark:text-white/40 font-semibold">/100</span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[5px] rounded-3xl relative mt-[10px]">
                          {userProfile && (
                            <div
                              className="absolute h-[5px] rounded-3xl bg-gradient-to-l from-black/60 to-black/60 dark:from-white/60 dark:to-white/60 w-0 transition-[width] duration-500"
                              style={{
                                width: `${formatWidth(
                                  parseFloat(userProfile?.stamina?.toString()),
                                  100,
                                )}%`,
                              }}
                            />
                          )}
                        </div>
                      </div>
                      <div>
                        <Button
                          onClick={() => router.push(ROUTER.MY_CHARACTERS)}
                          className="border-[1px] w-full border-black/20 dark:border-[#4E5156] dark:text-[#898989] text-[#555555] !py-[8px] !px-[14px] text-[14px] !leading-[18px] !rounded-[8px]"
                        >
                          See More
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
                {isMobile && (
                  <div className="flex justify-between h-[61px] border-[1px] dark:border-white/10 border-[#0000001A] rounded-b-[10px]">
                    <div className="flex justify-center items-center w-full h-full py-[15px]">
                      <div className="text-center">
                        <div className="text-black dark:text-white text-[12px] leading-[12px] font-[600]">
                          Daily Earning
                        </div>
                        <div className="flex flex-row items-center text-[14px] leading-[14px] text-black/30 dark:text-white gap-3 pt-2">
                          <div className="w-full">
                            <span className="text-black font-semibold dark:text-white ">
                              {parseFloat(earningProcess.totalEarning.toString())}
                            </span>
                            <span className="dark:text-white/40 font-semibold">
                              /{parseFloat(earningProcess.maxEarningPerDay.toString())}
                              &nbsp;
                              {getTokenName(earningProcess.tokenType)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center items-center w-full h-full border-l-[1px] border-r-[1px] dark:border-white/10 border-[#0000001A] py-[15px]">
                      <div className="text-center">
                        <div className="text-black dark:text-white text-[12px] leading-[12px] font-[600]">
                          {lang["rte/hp"]}
                        </div>
                        <div className="flex flex-row items-center text-[14px] leading-[14px] text-black/30 dark:text-white gap-3 pt-2">
                          <div className="w-full">
                            <span className="text-black font-semibold dark:text-white">
                              {Number(userProfile?.hp)}
                            </span>
                            <span className="dark:text-white/40 font-semibold">/100</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center items-center w-full h-full py-[15px]">
                      <div className="text-center">
                        <div className="text-black dark:text-white text-[12px] leading-[12px] font-[600]">
                          {lang["rte/stamina"]}
                        </div>
                        <div className="flex flex-row items-center text-[14px] leading-[14px] text-black/30 dark:text-white gap-3 pt-2">
                          <div className="w-full">
                            <span className="text-black font-semibold dark:text-white">
                              {userProfile &&
                                Number(parseFloat(userProfile?.stamina?.toString()) || 0)}
                            </span>
                            <span className="dark:text-white/40 font-semibold">/100</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ReadToEarnCharacterWebtoon;
