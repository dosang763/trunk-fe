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
import BackToTop2 from "./icons/BackToTop2";
import CircleTimerR2E from "./CircleTimerR2E";
import { SRTIcon } from "./icons/SRTIcon";
import ArrowUpIcon from "./icons/ArrowUpIcon";
import r2eApi from "../services/query/endpoints/r2e";
import { Button } from "./bases/Button";
import { TR2EReadingSession, Toomics_API_Seting_Type } from "../classes/R2e";
import { ROUTER } from "../constants/route";
import { SGTIcon } from "./icons/SGTIcon";
import { formatIntBalance } from "../utils/format";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import ENESuccess from "./icons/ENESuccess";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import comicApi from "../services/query/endpoints/comic";
import { getUserBalanceAndAvailable } from "./ComicDetailComponent";
import userApi from "../services/query/endpoints/user";
import { ELastConfirmLimitDateType, EToken_Type } from "../classes/User";
import { modalSliceActions } from "../features/modal/modal";
import moment from "moment";
import useIsWindowVisible from "../hooks/useIsWindowVisible";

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
  const [isVisibleBackToTop, setIsVisibleBackToTop] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(500);
  const [errorR2e, setErrorR2e] = useState<any>(null);
  const [isConfirmErrorEpisodeLimitToday, setIsConfirmErrorEpisodeLimitToday] = useState(false);
  const [isConfirmErrorEarningLimitToday, setIsConfirmErrorEarningLimitToday] = useState(false);
  const [textWarningR2e, setTextWarningR2e] = useState("");
  const [isShowWarning, setIsShowWarning] = useState(false);
  const [isForceShowEne, setIsForceShowEne] = useState(false);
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
    getReadingSession({}).then((res: any) => {
      if (res.isError) {
        setErrorR2e(res?.error?.data);
        return;
      }
      setR2eData(res?.data?.data);
      setTimeRemaining(res?.data?.data?.readingTimeRequired);
    });

    getUserProfile(undefined);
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

  const handleCompleteR2e = useCallback(() => {
    if (isLoading || !r2eData || episode.isEarned || !isWindowVisible) return;
    if (!isSuccess) {
      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight;

      if (timeRemaining === 0 && bottom) {
        setTextWarningR2e("");
        setIsShowWarning(false);
        setIsForceShowEne(true);
        setIsEligibleEarning(true);
      } else if (timeRemaining === 0 && !bottom) {
        setIsForceShowEne(true);
        setTextWarningR2e("Please finish reading the episode.");
        setIsShowWarning(true);
      } else if (timeRemaining > 0 && bottom) {
        setIsForceShowEne(true);
        setTextWarningR2e("Please spend more time on this episode.");
        setIsShowWarning(true);
      } else {
        setIsForceShowEne(false);
      }
    }
  }, [r2eData, episode.isEarned, isSuccess, timeRemaining, isLoading, isWindowVisible]);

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
      handleCompleteR2e();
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

      if (window.pageYOffset > 900) {
        setIsVisibleBackToTop(true);
      } else {
        setIsVisibleBackToTop(false);
      }

      if (textWarningR2e && !isShowWarning) {
        setIsForceShowEne(false);
      }

      handleCompleteR2e();
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleCompleteR2e]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleErrorR2e = async () => {
    if ([Toomics_API_Seting_Type.STAMINA, Toomics_API_Seting_Type.HP].includes(errorR2e?.type)) {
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
            episode.paymentType as any,
          );
          if (
            userAvailable.isLessThan(episodeNextPage.amount) ||
            userBalance.isLessThan(episodeNextPage.amount)
          ) {
            const dataBalanceReverse = getUserBalanceAndAvailable(
              userProfile,
              episode.paymentType === EWebtoonEpisodePaymentType.GT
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

  const showTimerR2eBody = () => {
    if (!r2eData || episode.isEarned) return;
    return (
      <div>
        {!isHiddenHeaderFooter || isForceShowEne ? (
          <div>
            {isSuccess && (
              <div className="flex justify-center">
                <ENESuccess />
              </div>
            )}
            <div className="relative">
              <div
                className={`${
                  textWarningR2e ? "rounded-[15px] cursor-pointer" : "rounded-full"
                } items-center w-[calc(100vw-24px)] sm:w-[346px] overflow-hidden`}
              >
                <div
                  className="relative flex justify-center items-center bg-[rgba(228,45,37,1)] h-[40px] w-full gap-1"
                  onClick={() => {
                    if (textWarningR2e) {
                      setIsShowWarning((pre) => !pre);
                    }
                  }}
                >
                  {isSuccess && (
                    <div className="text-[18px] leading-[18px] text-white font-semibold">
                      Success!
                    </div>
                  )}
                  <div className="text-[14px] leading-[14px] text-white/80">
                    {isSuccess ? "Earning" : "ENE Mission"}
                  </div>
                  <div className="flex">
                    <div className="h-[18px] w-6 mt-[4px]">
                      {r2eData?.willEarnCurrentSession?.GTEarning ? <SGTIcon /> : <SRTIcon />}
                    </div>
                    <span className="text-left font-semibold text-[18px] text-white">
                      {formatIntBalance(
                        r2eData?.willEarnCurrentSession?.GTEarning ||
                          r2eData?.willEarnCurrentSession?.RTEarning,
                      )}
                      {r2eData?.willEarnCurrentSession?.GTEarning ? "FLKZ" : "EP"}
                    </span>
                    {textWarningR2e && (
                      <div className="absolute top-3 right-5">
                        <ArrowUpIcon
                          className={`w-[12px] h-[12px] fill-white transition-transform duration-300 ${
                            isShowWarning ? "" : "rotate-180"
                          }`}
                        />
                      </div>
                    )}
                  </div>
                </div>
                {isShowWarning && (
                  <div className="h-[34px] flex justify-center bg-[rgba(249,224,225,1)] items-center w-full">
                    <div className="text-[14px] leading-[14px] text-[rgba(215,46,51,1)]">
                      {textWarningR2e}
                    </div>
                  </div>
                )}
              </div>
              {!isSuccess && (
                <div className="absolute top-[-10px] left-[-6px]">
                  <CircleTimerR2E
                    duration={r2eData?.readingTimeRequired}
                    timeRemaining={timeRemaining}
                  />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            {!isSuccess && (
              <CircleTimerR2E
                duration={r2eData?.readingTimeRequired}
                timeRemaining={timeRemaining}
              />
            )}
          </div>
        )}
      </div>
    );
  };

  const showErrorBody = () => {
    if (!errorR2e || episode.isEarned) return <></>;

    if (
      [Toomics_API_Seting_Type.STAMINA, Toomics_API_Seting_Type.HP].includes(errorR2e?.type) ||
      (Toomics_API_Seting_Type.EP_LIMIT === errorR2e?.type && !isConfirmErrorEpisodeLimitToday) ||
      (Toomics_API_Seting_Type.EARNING === errorR2e?.type && !isConfirmErrorEarningLimitToday)
    )
      return (
        <div className="flex justify-between items-center w-[calc(100vw-24px)] sm:w-[326px] gap-5 rounded-[10px] bg-[rgba(249,224,225,1)] border-[1px] border-[rgba(215,46,51,1)] px-[20px] py-[15px]">
          <div className="text-[rgba(215,46,51,1)] text-[16px] leading-[20px]">
            <div>{errorR2e?.message[0]}</div>
          </div>
          <Button
            className="h-[40px] px-[25px] rounded-[10px] text-[16px] leading-[22px] font-semibold bg-[rgba(228,45,37,1)] text-white"
            onClick={handleErrorR2e}
          >
            {[Toomics_API_Seting_Type.STAMINA, Toomics_API_Seting_Type.HP].includes(errorR2e?.type)
              ? "Refill"
              : "Confirm"}
          </Button>
        </div>
      );
    return <></>;
  };

  return (
    <div
      className={cn(
        "relative mx-auto w-full min-h-screen",
        "flex flex-col justify-start items-stretch",
        accessibilityState.theme,
      )}
      onClick={() => setIsHiddenHeaderFooter((pre) => !pre)}
    >
      <Head>
        <title>{`${episode?.webtoonComic?.title} - ${episode?.title} - TOO3`}</title>
        <meta name="description" content={episode?.title} />
      </Head>
      <div
        className={`fixed top-0 left-0 right-0 transition-transform duration-300 flex items-center bg-[rgba(242,242,242,1)] dark:bg-[rgba(34,34,34,1)] h-[69px] w-full ${
          isHiddenHeaderFooter ? "transform -translate-y-full" : "transform translate-y-0"
        }`}
      >
        <div className="flex container max-w-7xl mx-auto px-[20px] 2xl:px-10">
          <div
            onClick={() => router.push("/")}
            className="max-w-[225px] w-[150px] h-[42px] relative hidden lg:block"
          >
            <SiteBasicIcon className="fill-black dark:fill-white" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center mt-[6px] lg:ml-[30px]">
            <div
              className="text-[16px] lg:text-[18px] text-black/90 dark:text-white/90 cursor-pointer"
              onClick={() => router.push(`${ROUTER.WEBTOON}?id=${episode?.webtoonComicsId}`)}
            >
              {episode?.webtoonComic?.title}
            </div>
            <div className="mx-[10px] rotate-[180deg] hidden lg:block">
              <ArrowLeftCharacterIcon className="fill-[rgb(0,0,0,0.5)] dark:fill-[rgb(255,255,255,0.5)] w-[9px] h-[14px]" />
            </div>
            <div className="text-[14px] lg:text-[18px] text-black/50 dark:text-white/50">
              Episode {Number(episode?.episodeNumber) || episode?.episodeString}
            </div>
          </div>
        </div>
      </div>

      <div
        className={"container max-w-7xl mx-auto px-[20px] 2xl:px-10 mt-[69px] h-[calc(100vh-113px)] lg:h-[calc(100vh-135px)]"}
      >
        <div className="max-w-[500px] lg:max-w-[720px] mx-auto">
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
        <div className="h-[44px] lg:h-[66px]"></div>
      </div>

      <div
        className={`fixed bottom-0 left-0 right-0 transition-transform duration-300 flex justify-center items-center bg-[rgba(242,242,242,1)] dark:bg-[rgba(34,34,34,1)] h-[44px] lg:h-[66px] w-full ${
          isHiddenHeaderFooter ? "transform translate-y-full" : "transform translate-y-0"
        }`}
      >
        <div onClick={() => handleNextPageEpisode(episode?.previousEpisode)}>
          <ArrowLeftCharacterIcon
            className={`${
              !episode?.previousEpisode
                ? "cursor-not-allowed fill-black/30 dark:fill-white/30"
                : "fill-black dark:fill-white"
            } w-[24px] h-[24px]`}
          />
        </div>
        <div
          className="px-[74px]"
          onClick={() => router.push(`${ROUTER.WEBTOON}?id=${episode?.webtoonComicsId}`)}
        >
          <MenuIcon className="fill-black dark:fill-white relative w-[24px] h-[24px]" />
        </div>
        <div onClick={() => handleNextPageEpisode(episode?.nextEpisode)}>
          <ArrowSliderIcon
            className={`${
              !episode?.nextEpisode
                ? "cursor-not-allowed fill-black/30 dark:fill-white/30"
                : "fill-black dark:fill-white"
            }  w-[24px] h-[24px]`}
          />
        </div>
      </div>

      <div
        className={`fixed flex items-center bottom-[50px] lg:bottom-[106px]  ${
          isMobile ? "left-[12px]" : "right-[60px]"
        }`}
      >
        {!errorR2e ? showTimerR2eBody() : showErrorBody()}

        {isVisibleBackToTop && (
          <div className="hidden lg:block cursor-pointer ml-[15px]" onClick={scrollToTop}>
            <BackToTop2 isDarkMode={accessibilityState.theme === "dark"} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadEpisodeComponent;
