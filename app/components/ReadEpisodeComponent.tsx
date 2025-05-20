import cn from "classnames";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import { EWebtoonEpisode, EWebtoonEpisodePaymentType } from "../classes/Comic";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import Head from "next/head";
import SiteBasicIcon from "./icons/SiteBasicIcon";
import ArrowLeftCharacterIcon from "./icons/ArrowLeftCharacterIcon";
import ArrowSliderIcon from "./icons/ArrowSliderIcon";
import MenuIcon from "./icons/MenuIcon";
import { SRTIcon } from "./icons/SRTIcon";
import ArrowUpIcon from "./icons/ArrowUpIcon";
import r2eApi from "../services/query/endpoints/r2e";
import { TR2EReadingSession, Toomics_API_Seting_Type } from "../classes/R2e";
import { ROUTER } from "../constants/route";
import { SGTIcon } from "./icons/SGTIcon";
import { formatIntBalance } from "../utils/format";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import comicApi from "../services/query/endpoints/comic";
import { getUserBalanceAndAvailable } from "./ComicDetailComponent";
import userApi from "../services/query/endpoints/user";
import { ELastConfirmLimitDateType, EToken_Type } from "../classes/User";
import { modalSliceActions } from "../features/modal/modal";
import moment from "moment";
import useIsWindowVisible from "../hooks/useIsWindowVisible";
import { Button } from "./bases/Button";
import ArrowNextChapterIcon from "./icons/ArrowNextChapter";
import { authActions } from "../features/auth/authSlice";
import { TRoute } from "../features/route/routeSlice";
import EnjoyAndEarnIcon from "./icons/EnjoyAndEarn";

type Props = {
  episode: EWebtoonEpisode;
};

const ReadEpisodeComponent: React.FC<Props> = ({ episode }) => {
  const dispatch = useAppDispatch();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [updateLastConfirmLimitDate] = userApi.useUpdateLastConfirmLimitDateMutation();
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const router = useRouter();
  const webtoonEpisodeId = router.query.id;
  const [getReadingSession] = r2eApi.useLazyGetReadingSessionQuery();
  const [putReadingSession, { isSuccess, isError, isLoading }] =
    r2eApi.usePutReadingSessionMutation();
  const [isHiddenHeaderFooter, setIsHiddenHeaderFooter] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(500);
  const [errorR2e, setErrorR2e] = useState<any>(null);
  const [isConfirmErrorEpisodeLimitToday, setIsConfirmErrorEpisodeLimitToday] = useState(false);
  const [isConfirmErrorEarningLimitToday, setIsConfirmErrorEarningLimitToday] = useState(false);
  const [textWarningR2e, setTextWarningR2e] = useState("");
  const [isShowWarningAndError, setIsShowWarningAndError] = useState(false);
  const [r2eData, setR2eData] = useState<TR2EReadingSession>();
  const [seconds, setSeconds] = useState(0);
  const [isMobile] = useWindowResizeMobile(1024);
  const [isEligibleEarning, setIsEligibleEarning] = useState(false);
  const [handleBuyEpisode, { isSuccess: isSuccessBuyEpisode, isError: isErrorBuyEpisode }] =
    comicApi.useBuyEpisodeMutation();
  const [getEpisode] = comicApi.useLazyGetEpisodeQuery();
  const [episodeWillNextPage, setEpisodeWillNextPage] = useState<EWebtoonEpisode>();
  const isWindowVisible = useIsWindowVisible();

  useEffect(() => {
    getUserProfile(undefined);

    if (episode.isEarned) return;
    getReadingSession({}).then((res: any) => {
      if (res.isError) {
        setErrorR2e(res?.error?.data);
        setIsShowWarningAndError(true);
        return;
      }
      setR2eData(res?.data?.data);
      setTimeRemaining(res?.data?.data?.readingTimeRequired);
    });
  }, [webtoonEpisodeId]);

  useEffect(() => {
    const lastConfirmEarningLimitDate = userProfile?.lastConfirmEarningLimitDate;
    const lastConfirmEpisodeLimitDate = userProfile?.lastConfirmEpisodeLimitDate;

    if (lastConfirmEarningLimitDate) {
      const check = moment(new Date()).diff(moment(lastConfirmEarningLimitDate), "hours");
      if (check < 24) {
        setIsConfirmErrorEarningLimitToday(true);
      }
    }

    if (lastConfirmEpisodeLimitDate) {
      const check = moment(new Date()).diff(moment(lastConfirmEpisodeLimitDate), "hours");
      if (check < 24) {
        setIsConfirmErrorEpisodeLimitToday(true);
      }
    }
  }, [isConfirmErrorEpisodeLimitToday, isConfirmErrorEarningLimitToday, userProfile]);

  useEffect(() => {
    if (episode.isEarned) return;

    if (Toomics_API_Seting_Type.STAMINA === errorR2e?.type) {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-refill-stamina-r2e",
          propsState: {
            curStamina: Number(userProfile?.stamina),
          },
        }),
      );
      return;
    }

    if (Toomics_API_Seting_Type.HP === errorR2e?.type) {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-refill-hp-r2e",
          propsState: {
            currentHP: Number(userProfile?.hp),
          },
        }),
      );
      return;
    }
  }, [errorR2e]);

  const handleCompleteR2e = useCallback(
    (fromScroll: boolean) => {
      if (isLoading || !r2eData || episode.isEarned || !isWindowVisible) return;
      if (!isSuccess) {
        const bottom =
          Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight;

        if (timeRemaining === 0 && bottom) {
          setTextWarningR2e("");
          setIsShowWarningAndError(false);
          setIsHiddenHeaderFooter(false);
          setIsEligibleEarning(true);
        } else if (timeRemaining === 0 && !bottom && textWarningR2e && fromScroll) {
          setIsHiddenHeaderFooter(true);
        } else if (timeRemaining === 0 && !bottom) {
          setIsHiddenHeaderFooter(false);
          setTextWarningR2e("Please finish reading the episode.");
          setIsShowWarningAndError(true);
        } else if (timeRemaining > 0 && bottom) {
          setIsHiddenHeaderFooter(false);
          setTextWarningR2e("Please spend more time on this episode.");
          setIsShowWarningAndError(true);
        } else {
          setIsHiddenHeaderFooter(true);
        }
      }
    },
    [
      r2eData,
      episode.isEarned,
      isSuccess,
      timeRemaining,
      isLoading,
      isWindowVisible,
      textWarningR2e,
    ],
  );

  useEffect(() => {
    if (isEligibleEarning) {
      putReadingSession({
        webtoonEpisodesId: Number(webtoonEpisodeId),
        timeReading: seconds,
      });
    }
  }, [isEligibleEarning, putReadingSession]);

  useEffect(() => {
    if (isError && !isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [isError, dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isWindowVisible) {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isWindowVisible]);

  useEffect(() => {
    if (!r2eData || episode.isEarned || !isWindowVisible) return;
    let interval: any;

    if (timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
    } else {
      handleCompleteR2e(false);
    }

    return () => clearInterval(interval);
  }, [r2eData, timeRemaining, handleCompleteR2e, episode.isEarned, isWindowVisible]);

  useEffect(() => {
    const handleScroll = () => {
      setIsHiddenHeaderFooter(true);

      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight;

      const top = window.pageYOffset === 0;

      if (bottom || top) {
        setIsHiddenHeaderFooter(false);
      }

      handleCompleteR2e(true);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleCompleteR2e]);

  const handleErrorR2e = async () => {
    if (
      [Toomics_API_Seting_Type.STAMINA, Toomics_API_Seting_Type.HP, "character/earning"].includes(
        errorR2e?.type,
      )
    ) {
      router.push(ROUTER.MY_CHARACTERS);
    } else if (Toomics_API_Seting_Type.EP_LIMIT === errorR2e?.type) {
      await updateLastConfirmLimitDate({ type: ELastConfirmLimitDateType.EPISODE });
      setIsConfirmErrorEpisodeLimitToday(true);
    } else if (Toomics_API_Seting_Type.EARNING === errorR2e?.type) {
      await updateLastConfirmLimitDate({ type: ELastConfirmLimitDateType.EARNING });
      setIsConfirmErrorEarningLimitToday(true);
    }
  };

  const handleNextPageEpisode = useCallback(
    (episodeNextPage?: EWebtoonEpisode) => {
      if (!episodeNextPage) return;

      setEpisodeWillNextPage(episodeNextPage);

      getEpisode({ id: Number(episodeNextPage.id) }).then((res: any) => {
        if (res?.data) {
          router.push(
            `${ROUTER.WEBTOON}/episode?comic=${episode?.webtoonComicsId}&id=${episodeNextPage.id}`,
          );
        } else if (res?.error?.data?.type === "webtoon/not-have-access") {
          if (!userProfile) return;

          const { userBalance, userAvailable } = getUserBalanceAndAvailable(
            userProfile,
            episodeNextPage.paymentType as any,
          );
          if (
            userAvailable.isLessThan(episodeNextPage.amount) ||
            userBalance.isLessThan(episodeNextPage.amount)
          ) {
            const dataBalanceReverse = getUserBalanceAndAvailable(
              userProfile,
              episodeNextPage.paymentType === EWebtoonEpisodePaymentType.GT
                ? EToken_Type.RT
                : EToken_Type.GT,
            );
            const redirectUrl =
              Number(dataBalanceReverse.userBalance) === 0 ||
              Number(dataBalanceReverse.userAvailable) === 0
                ? ROUTER.MY_WALLET
                : ROUTER.SWAP;
            dispatch(
              modalSliceActions.addToQueue({
                type: "popup/confirm-insufficient-tokens",
                propsState: {
                  redirectUrl,
                },
              }),
            );
          } else {
            const redirectUrl = `${ROUTER.WEBTOON}/episode?comic=${episode?.webtoonComicsId}&id=${episodeNextPage.id}`;

            if (userProfile?.isShowTokenDeductionPopup) {
              dispatch(
                modalSliceActions.addToQueue({
                  type: "popup/confirm-token-deduction",
                  propsState: {
                    episodeId: episodeNextPage.id,
                    tokenType: episodeNextPage.paymentType,
                    amount: episodeNextPage.amount,
                    redirectUrl,
                  },
                }),
              );
            } else {
              handleBuyEpisode({
                id: episodeNextPage.id,
              });
            }
          }
        } else if (res?.error?.data?.type === "auth/token") {
          dispatch(
            authActions.setPreviousRoute(
              `${ROUTER.WEBTOON}/episode?comic=${episode?.webtoonComicsId}&id=${episodeNextPage.id}` as TRoute,
            ),
          );
          router.push(ROUTER.LOGIN);
        }
      });
    },
    [episode, userProfile, dispatch, handleBuyEpisode],
  );

  useEffect(() => {
    if (isSuccessBuyEpisode && episodeWillNextPage) {
      getUserProfile(undefined);
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Purchased episode successfully",
          description: "You have successfully purchased the episode comic.",
        }),
      );
      router.push(
        `${ROUTER.WEBTOON}/episode?comic=${episode?.webtoonComicsId}&id=${episodeWillNextPage.id}`,
      );
    }
  }, [isSuccessBuyEpisode, episodeWillNextPage, dispatch]);

  useEffect(() => {
    if (isErrorBuyEpisode) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [isErrorBuyEpisode, dispatch]);

  const ShowErrorBody = useCallback(() => {
    if (!errorR2e || episode.isEarned) return <></>;

    return (
      <div className="text-center">
        <div className="text-white/70 text-[14px] leading-[18px]">
          <div>{errorR2e?.message[0]}</div>
        </div>
        <div
          className="mt-[5px] text-[rgba(238,49,47,1)] text-[14px] leading-[18px] underline font-semibold"
          onClick={handleErrorR2e}
        >
          {[Toomics_API_Seting_Type.STAMINA, Toomics_API_Seting_Type.HP].includes(errorR2e?.type)
            ? "Refill"
            : "Confirm"}
        </div>
      </div>
    );
  }, [episode, errorR2e]);

  const ShowTimerR2eBody = useCallback(() => {
    if (!errorR2e && !r2eData) return <></>;
    if (
      episode.isEarned ||
      (Toomics_API_Seting_Type.EP_LIMIT === errorR2e?.type && isConfirmErrorEpisodeLimitToday) ||
      (Toomics_API_Seting_Type.EARNING === errorR2e?.type && isConfirmErrorEarningLimitToday)
    )
      return <></>;

    return (
      <div
        className={`${
          (textWarningR2e || errorR2e) && "cursor-pointer"
        } rounded-t-[20px] sm:rounded-[10px] items-center w-[100vw] sm:w-[375px] overflow-hidden`}
      >
        <div className="items-center bg-[rgba(17,17,17,1)] dark:bg-[rgba(26,26,26,1)] min-h-[54px] w-full gap-1 px-[20px] py-[15px]">
          <div
            className="flex justify-between w-full"
            onClick={() => {
              if (textWarningR2e || errorR2e) {
                setIsShowWarningAndError((pre) => !pre);
              }
            }}
          >
            <div className="flex">
              <div className="text-[16px] leading-[20px] font-semibold text-white">
                ENE Mission{r2eData && ":"}
              </div>
              {r2eData && (
                <div className="flex">
                  <div className="h-[20px] w-6 mt-[1px]">
                    {r2eData?.willEarnCurrentSession?.GTEarning ? <SGTIcon /> : <SRTIcon />}
                  </div>
                  <span className="text-[16px] leading-[20px] font-semibold text-white">
                    {formatIntBalance(
                      r2eData?.willEarnCurrentSession?.GTEarning ||
                        r2eData?.willEarnCurrentSession?.RTEarning,
                    )}
                    {r2eData?.willEarnCurrentSession?.GTEarning ? "FLKZ" : "EP"}
                  </span>
                </div>
              )}
            </div>
            {r2eData ? (
              isSuccess ? (
                <div className="text-[20px] leading-[20px] text-[rgba(238,49,47,1)] font-semibold">
                  Success!
                </div>
              ) : (
                <div className="flex items-center">
                  <div className="text-[16px] leading-[20px] font-semibold text-white/60">
                    {timeRemaining} sec
                  </div>
                  {textWarningR2e && (
                    <div className="pl-2 pt-1 pr-1">
                      <ArrowUpIcon
                        className={`w-[12px] h-[12px] fill-white transition-transform duration-300 ${
                          !isShowWarningAndError ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  )}
                </div>
              )
            ) : (
              <div className="pl-2 pt-1 pr-1">
                <ArrowUpIcon
                  className={`w-[12px] h-[12px] fill-white transition-transform duration-300 ${
                    !isShowWarningAndError ? "rotate-180" : ""
                  }`}
                />
              </div>
            )}
          </div>
          {isShowWarningAndError && (
            <div className="mt-[5px] bg-white/10 dark:bg-white/[0.08] py-[20px] rounded-[10px] flex justify-center items-center">
              {errorR2e ? (
                <ShowErrorBody />
              ) : (
                <div className="text-[14px] leading-[18px] text-white/70">{textWarningR2e}</div>
              )}
            </div>
          )}
          {isMobile && (
            <div className="flex justify-end items-center gap-[4px] border-white/10 border-t-[0.5px] pt-[4px] mt-[4px]">
              <p className="text-[8px] text-white/20">Powered by </p>
              <EnjoyAndEarnIcon />
            </div>
          )}
        </div>
      </div>
    );
  }, [
    errorR2e,
    r2eData,
    episode.isEarned,
    isConfirmErrorEpisodeLimitToday,
    isConfirmErrorEarningLimitToday,
    textWarningR2e,
    isSuccess,
    timeRemaining,
    isShowWarningAndError,
    isMobile,
  ]);

  return (
    <div
      className={cn(
        "relative mx-auto w-full min-h-screen h-fit",
        "flex flex-col justify-start items-stretch",
        accessibilityState.theme,
        episode.isDarkMode && "bg-[#000000]",
        !episode.isDarkMode && "bg-[#ffffff]",
      )}
    >
      <Head>
        <title>{`${episode?.webtoonComic?.title} - ${episode?.title} - TOO3`}</title>
        <meta name="description" content={episode?.title} />
      </Head>
      <div
        className={`fixed top-0 left-0 right-0 transition-transform duration-300 flex items-center bg-[rgba(47,47,47,1)] h-[69px] w-full transform ${
          isHiddenHeaderFooter && "-translate-y-full"
        }`}
      >
        <div className="flex container max-w-7xl mx-auto px-[20px] 2xl:px-10 items-center">
          <div
            onClick={() => router.push("/")}
            className="w-[104px] h-[27px] relative hidden lg:block"
          >
            <SiteBasicIcon className="fill-white" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center lg:ml-[30px]">
            <div
              className="text-[16px] lg:text-[18px] text-white/90 cursor-pointer"
              onClick={() => router.push(`${ROUTER.WEBTOON}?id=${episode?.webtoonComicsId}`)}
            >
              {episode?.webtoonComic?.title}
            </div>
            <div className="mx-[10px] rotate-[180deg] hidden lg:block">
              <ArrowLeftCharacterIcon className="fill-[rgb(255,255,255,0.5)] w-[9px] h-[14px]" />
            </div>
            <div className="text-[14px] lg:text-[18px] text-white/50">
              Episode {Number(episode?.episodeNumber) || episode?.episodeString}
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto 2xl:px-10 h-full">
        <div className="max-w-[500px] lg:max-w-[720px] mx-auto pb-[161px] lg:pb-[66px]">
          <div onClick={() => setIsHiddenHeaderFooter((prev) => !prev)}>
            {isMobile
              ? episode?.imagesThumbnail.map((img, index) => (
                  <div key={index}>
                    <img src={img} alt="" className="w-full h-full" />
                  </div>
                ))
              : episode?.images.map((img, index) => (
                  <div key={index}>
                    <img src={img} alt="" className="w-full h-full" />
                  </div>
                ))}
          </div>
          <div className="mt-[35px]">
            {episode.nextEpisode && (
              <div className="flex justify-center px-[10px] py-[20px] h-[98px] items-center">
                <div
                  className={`flex justify-between items-center w-full sm:w-[520px] p-[10px] border rounded-[5px] ${
                    episode.isDarkMode ? "border-white/[0.15]" : "border-black/[0.15]"
                  }`}
                >
                  <div className="flex gap-[10px]">
                    <div className="w-[64px] h-[38px] rounded-[3px] overflow-hidden">
                      <img
                        src={episode.nextEpisode?.avatar}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between">
                      <div
                        className={`text-[12px] leading-[15px] font-semibold ${
                          episode.isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        {episode.nextEpisode?.title}
                      </div>
                      <div
                        className={`text-[12px] leading-[15px] font-normal ${
                          episode.isDarkMode ? "text-white/50" : "text-black/50"
                        }`}
                      >
                        Episode
                        {Number(episode.nextEpisode?.episodeNumber) ||
                          episode.nextEpisode?.episodeString}
                      </div>
                    </div>
                  </div>
                  <Button
                    className="btn-primary w-[97px] h-[38px] rounded-[5px] text-white py-[11px] px-[10px] text-[12px]"
                    onClick={() => handleNextPageEpisode(episode?.nextEpisode)}
                  >
                    <div className="flex justify-between gap-[5px]">
                      <div>Read Next</div>
                      <ArrowNextChapterIcon />
                    </div>
                  </Button>
                </div>
              </div>
            )}
            <div
              className="h-[212px] lg:h-[279px] px-[20px] flex flex-col justify-center items-center"
              onClick={() => setIsHiddenHeaderFooter((prev) => !prev)}
            >
              <div className="text-[14px] leading-[18px] font-semibold text-[rgba(238,49,47,1)]">
                This TOO3 webtoon is protected by copyright law.
              </div>
              <div
                className={`text-center mt-[5px] text-[12px] leading-[15px] font-normal ${
                  episode.isDarkMode ? "text-white/40" : "text-black/40"
                }`}
              >
                {isMobile ? (
                  <>
                    <div>Any unauthorized use, reproduction, or distribution is strictly</div>
                    <div>prohibited and may result in legal consequences under the</div>
                    <div>applicable copyright and intellectual property laws.</div>
                  </>
                ) : (
                  <>
                    <div>
                      Any unauthorized use, reproduction, or distribution is strictly prohibited and
                      may result in legal
                    </div>
                    <div>
                      consequences under the applicable copyright and intellectual property laws.
                    </div>
                  </>
                )}
              </div>
              <div className="mt-[15px] w-[100px]">
                <SiteBasicIcon className={`${episode.isDarkMode ? "fill-white" : "fill-black}"}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`fixed bottom-0 left-0 right-0 transition-transform duration-300 flex justify-center items-center bg-[rgba(47,47,47,1)] h-[44px] lg:h-[66px] w-full transform ${
          isHiddenHeaderFooter && "translate-y-full"
        }`}
      >
        <div onClick={() => handleNextPageEpisode(episode?.previousEpisode)}>
          <ArrowLeftCharacterIcon
            className={`${
              !episode?.previousEpisode ? "cursor-not-allowed fill-white/30" : "fill-white"
            } w-[24px] h-[24px]`}
          />
        </div>
        <div
          className="px-[74px]"
          onClick={() => router.push(`${ROUTER.WEBTOON}?id=${episode?.webtoonComicsId}`)}
        >
          <MenuIcon className="fill-white relative w-[24px] h-[24px]" />
        </div>
        <div onClick={() => handleNextPageEpisode(episode?.nextEpisode)}>
          <ArrowSliderIcon
            className={`${
              !episode?.nextEpisode ? "cursor-not-allowed fill-white/30" : "fill-white"
            }  w-[24px] h-[24px]`}
          />
        </div>
      </div>
      <div
        className={`fixed flex items-center bottom-[43px] sm:bottom-[54px] lg:bottom-[76px] right-0 sm:right-[20px] lg:right-[40px] transition-transform duration-300 ${
          isShowWarningAndError && isHiddenHeaderFooter
            ? "transform translate-y-[180px] sm:translate-y-[194px] lg:translate-y-[225px]"
            : isHiddenHeaderFooter
              ? "transform translate-y-[100px] sm:translate-y-[111px] lg:translate-y-[133px]"
              : ""
        }`}
      >
        <ShowTimerR2eBody />
      </div>
    </div>
  );
};

export default ReadEpisodeComponent;
