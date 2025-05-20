import BigNumber from "bignumber.js";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  EWebtoonComic,
  EWebtoonEpisode,
  EWebtoonEpisodePaymentType,
  TWebtoonComicsClassification,
  TWebtoonComicsDay,
} from "../classes/Comic";
import { TDirection } from "../classes/Marketplace";
import { EToken_Type, TUserProfile } from "../classes/User";
import { MENU_CODE, ROUTER } from "../constants/route";
import { modalSliceActions } from "../features/modal/modal";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import comicApi from "../services/query/endpoints/comic";
import userApi from "../services/query/endpoints/user";
import { formatIntBalance, shortenString } from "../utils/format";
import { Button } from "./bases/Button";
import { capitalFirstLetter, getDay } from "./ComicsComponent";
import { ReverseIcon } from "./icons/ReverseIcon";
import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";
import TheLockIcon from "./icons/TheLockIcon";
import NotFoundData from "./NotFoundData";

export const getUserBalanceAndAvailable = (user: TUserProfile, tokenType: EToken_Type) => {
  return {
    userBalance:
      tokenType === EToken_Type.GT ? new BigNumber(user.GTBalance) : new BigNumber(user.RTBalance),
    userAvailable:
      tokenType === EToken_Type.GT
        ? new BigNumber(user.GTAvailable)
        : new BigNumber(user.RTAvailable),
  };
};

const ComicDetailComponent = () => {
  const authState = useAppSelector((state) => state.auth);
  const [day] = useState<TWebtoonComicsDay>(getDay());
  const { theme } = useAppSelector((state) => state.accessibility);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const dispatch = useAppDispatch();
  const [getComic, { isFetching }] = comicApi.useLazyGetComicQuery();
  const [getEpisodes, { isFetching: isFetchingEpisodes }] = comicApi.useLazyGetEpisodesQuery();
  const [getEpisode] = comicApi.useLazyGetEpisodeQuery();
  const [handleBuyEpisode, { isSuccess, isError }] = comicApi.useBuyEpisodeMutation();
  const [comic, setComic] = useState<EWebtoonComic>();
  const [episodes, setEpisodes] = useState<EWebtoonEpisode[]>([]);
  const [isMobile] = useWindowResizeMobile(1024);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [direction, setDirection] = useState<TDirection>("ASC");
  const [totalPages, setTotalPages] = useState(1);
  const [isRefeshEpisodes, setIsRefeshEpisodes] = useState(false);
  const [isRefeshComic, setIsRefeshComic] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState("");

  const uProfile = useRef<TUserProfile>();
  useEffect(() => {
    uProfile.current = userProfile;
  }, [userProfile]);

  const router = useRouter();
  const webtoonComicsId = router.query.id;

  const handleGetEpisodes = (
    page: number,
    limit: number,
    webtoonComicsId: number,
    direction: TDirection
  ) => {
    getEpisodes({
      page,
      limit,
      webtoonComicsId,
      direction,
    }).then((res: any) => {
      if (res.data) {
        setEpisodes(res?.data?.data);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPage);
      }
    });
  };

  useEffect(() => {
    getComic({ id: Number(webtoonComicsId) }).then((res: any) => {
      setComic(res?.data?.data as EWebtoonComic);
    });
    handleGetEpisodes(page, limit, Number(webtoonComicsId), direction);
  }, [webtoonComicsId]);

  useEffect(() => {
    handleGetEpisodes(page, limit, Number(webtoonComicsId), direction);
  }, [direction]);

  const handleDirection = useCallback(() => {
    setPage(1);
    setDirection(direction === "ASC" ? "DESC" : "ASC");
  }, [direction]);

  useEffect(() => {
    if (isRefeshEpisodes) {
      getEpisodes({
        page: 1,
        limit: 100,
        webtoonComicsId: Number(webtoonComicsId),
        direction,
      }).then((res: any) => {
        if (res.data) {
          setEpisodes(res?.data?.data);
        }
      });

      setIsRefeshEpisodes(false);
    }
  }, [isRefeshEpisodes]);

  useEffect(() => {
    if (isRefeshComic) {
      getComic({ id: Number(webtoonComicsId) }).then((res: any) => {
        setComic(res?.data?.data as EWebtoonComic);
      });
      setIsRefeshComic(false);
    }
  }, [isRefeshComic]);

  const listRef = useRef<HTMLDivElement>(null);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }

    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isBottom(listRef) && page < totalPages && !isFetchingEpisodes) {
        setPage(page + 1);
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [page, totalPages, isBottom, dispatch, isFetchingEpisodes]);

  useEffect(() => {
    if (page > 1) {
      getEpisodes({
        page,
        limit,
        webtoonComicsId: Number(webtoonComicsId),
        direction,
      }).then((res: any) => {
        if (res.data) {
          setEpisodes((prev) => [...prev, ...res?.data?.data]);
          setTotal(res.data.total);
          setTotalPages(res.data.totalPage);
        }
      });
    }
  }, [page]);

  const textShowHandle = (episode: EWebtoonEpisode) => {
    if (episode.isRead) {
      return (
        <div className="font-semibold text-[14px] lg:text-[18px] text-center">
          {episode.id === comic?.recentlyReadEpisodeId ? (
            <>
              <div>Recently</div>
              <div>Read</div>
            </>
          ) : (
            "Read"
          )}
        </div>
      );
    } else {
      if (episode.paymentType === EWebtoonEpisodePaymentType.FREE) {
        return <div className="font-semibold text-[14px] lg:text-[18px]">Free</div>;
      } else {
        return (
          <div className="flex">
            <div className="h-[20px] w-6 lg:mt-[2px]">
              {episode.paymentType === EWebtoonEpisodePaymentType.GT ? <SGTIcon /> : <SRTIcon />}
            </div>
            <span className="text-left font-semibold text-[14px] lg:text-[16px]">
              {formatIntBalance(episode.amount)}
              {!isMobile
                ? episode.paymentType === EWebtoonEpisodePaymentType.GT
                  ? "FLKZ"
                  : "EP"
                : ""}
            </span>
          </div>
        );
      }
    }
  };

  useEffect(() => {
    if (authState.isAuth) {
      getUserProfile(undefined);
    }
  }, []);

  const handleClickEpisode = (episode: EWebtoonEpisode) => {
    if (!authState.isAuth) {
      router.push(`${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${episode?.id}`);
    } else {
      if (!uProfile || !uProfile.current || !comic) return;

      if (episode.paymentType === EWebtoonEpisodePaymentType.FREE || episode.isBuyed) {
        router.push(`${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${episode.id}`);
        return;
      }

      const { userBalance, userAvailable } = getUserBalanceAndAvailable(
        uProfile.current,
        episode.paymentType as any
      );
      if (userAvailable.isLessThan(episode.amount) || userBalance.isLessThan(episode.amount)) {
        const dataBalanceReverse = getUserBalanceAndAvailable(
          uProfile.current,
          episode.paymentType === EWebtoonEpisodePaymentType.GT ? EToken_Type.RT : EToken_Type.GT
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
          })
        );
      } else {
        const redirect = `${ROUTER.WEBTOON}/episode?comic=${episode?.webtoonComicsId}&id=${episode.id}`;
        setRedirectUrl(redirect);
        if (uProfile?.current?.isShowTokenDeductionPopup) {
          dispatch(
            modalSliceActions.addToQueue({
              type: "popup/confirm-token-deduction",
              propsState: {
                episodeId: episode.id,
                tokenType: episode.paymentType,
                amount: episode.amount,
                redirectUrl: redirect,
              },
            })
          );
        } else {
          handleBuyEpisode({
            id: episode.id,
          });
        }
      }
    }
  };

  const handleRedirectEpisode = useCallback(() => {
    if (!authState.isAuth) {
      if (comic?.firstEpisode?.id) {
        router.push(`${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${comic?.firstEpisode?.id}`);
      }
    } else {
      if (comic?.continueReadingEpisode) {
        getEpisode({ id: Number(comic?.continueReadingEpisode?.id) }).then((res: any) => {
          if (res?.data) {
            router.push(
              `${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${comic?.continueReadingEpisode?.id}`
            );
          } else if (res?.error?.data?.type === "webtoon/not-have-access") {
            handleClickEpisode(comic?.continueReadingEpisode as any);
          }
        });
      } else if (!comic?.continueReadingEpisode && comic?.recentlyReadEpisodeId) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "There is no next episode.",
          })
        );
      } else {
        getEpisode({ id: Number(comic?.firstEpisode?.id) }).then((res: any) => {
          if (res?.data) {
            router.push(
              `${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${comic?.firstEpisode?.id}`
            );
          } else if (res?.error?.data?.type === "webtoon/not-have-access") {
            handleClickEpisode(comic?.firstEpisode as any);
          }
        });
      }
    }
  }, [comic, authState]);

  useEffect(() => {
    if (isSuccess) {
      getUserProfile(undefined);
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Purchased episode successfully",
          description: "You have successfully purchased the episode comic.",
        })
      );
      router.push(redirectUrl);
    }
  }, [isSuccess, redirectUrl, dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        })
      );
    }
  }, [isError, dispatch]);

  const renderBody = useCallback(() => {
    if (isFetching && isFetchingEpisodes) {
      return (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      );
    }

    if (!comic && !isFetching) {
      return <NotFoundData title="The Comic does not exist" pageType={MENU_CODE.WEBTOON} />;
    }

    return (
      <div className="container max-w-7xl mx-auto lg:px-[20px] lg:pt-[30px] lg:pb-10 2xl:px-10 md:pb-[60px]">
        <div className="flex flex-col items-center lg:flex-row lg:items-start lg:justify-between lg:gap-6">
          <div
            className={
              "w-full lg:w-[375px] h-full lg:rounded-[15px] shadow-lg shadow-black/10 overflow-hidden relative"
            }
          >
            <div>
              <img
                src={comic?.imageMobile}
                alt={comic?.title}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
            <div
              className={`px-[30px] pt-[20px] ${
                isMobile
                  ? "absolute bottom-0 bg-custom-gradient w-full"
                  : "pb-[40px] bg-white dark:bg-[rgba(35,35,35,1)]"
              }`}
            >
              <div className="flex gap-2">
                <div className="text-[16px] leading-[20px] text-[rgba(229,105,143,1)]">
                  {comic?.webtoonGenre?.title}
                </div>
                {comic?.day?.includes(day) && (
                  <div className="bg-[#E42D25] text-white text-[12px] leading-[12px] font-bold px-[4px] py-[3px] rounded-[2px]">
                    {capitalFirstLetter(day)}
                  </div>
                )}
                {comic?.classification?.includes(TWebtoonComicsClassification.COMPLETED) && (
                  <div
                    className={`text-white text-[12px] leading-[12px] font-bold px-[4px] py-[3px] rounded-[2px] 
                                        ${isMobile ? "bg-black" : "bg-black/20"} `}
                  >
                    END
                  </div>
                )}
              </div>
              <div
                className={`text-[30px] font-black py-[5px] 
                            ${
                              isMobile
                                ? "text-white leading-[30px]"
                                : "text-black/90 dark:text-white/90 leading-[39px]"
                            }
                            `}
              >
                {comic?.title}
              </div>
              <div
                className={`${
                  isMobile
                    ? "text-[14px] leading-[14px] text-white/60"
                    : "text-[16px] leading-[20px] text-black/60 dark:text-white/60"
                }`}
              >
                {comic?.webtoonAuthor?.name}
              </div>
              <div
                className={`text-[16px] ${
                  isMobile
                    ? "pt-[10px] leading-[17.6px] text-white/60"
                    : "py-[20px] leading-[21px] text-black/60 dark:text-white/60"
                }`}
              >
                {comic?.description}
              </div>
              {!isMobile && (
                <Button
                  disabled={!comic?.firstEpisode}
                  className="w-full h-[45px] rounded-[10px] text-[16px] font-semibold bg-[#E42D25] text-white disabled:bg-[#E6E6E6] disabled:text-[#555] disabled:dark:bg-[#595B5F] disabled:dark:text-white/30 disabled:cursor-not-allowed"
                  onClick={handleRedirectEpisode}
                >
                  {comic?.recentlyReadEpisodeId ? "Continue Reading" : "First Episode"}
                </Button>
              )}
            </div>
          </div>
          {isMobile && (
            <div className="w-full pt-[15px] pb-[25px] px-[30px] bg-black">
              <Button
                disabled={!comic?.firstEpisode}
                className="w-full h-[45px] rounded-[10px] text-[16px] font-semibold bg-[#E42D25] text-white disabled:bg-[#E6E6E6] disabled:text-[#555] disabled:dark:bg-[#595B5F] disabled:dark:text-white/30 disabled:cursor-not-allowed"
                onClick={handleRedirectEpisode}
              >
                {comic?.recentlyReadEpisodeId ? "Continue Reading" : "First Episode"}
              </Button>
            </div>
          )}
          <div className="h-full w-full lg:max-w-[calc(100%-375px)] pt-[16px] lg:pt-0">
            <div className="flex justify-between pb-[16px] text-[16px] px-[20px] lg:px-[10px]">
              <div className="text-black/70 dark:text-white/70">{total} episodes</div>
              <div className="flex gap-2 cursor-pointer" onClick={handleDirection}>
                <div className="pt-[4px]">
                  <ReverseIcon fill={theme === "dark" ? "rgba(255,255,255,1)" : "rgba(0,0,0,1)"} />
                </div>
                <div className="text-black/70 dark:text-white/70 text-[14px] lg:text-[16px]">
                  Sort Order
                </div>
              </div>
            </div>

            {isRefeshEpisodes ? (
              <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
                <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
              </div>
            ) : (
              <div ref={listRef} className="">
                {episodes.map((episode, index) => (
                  <div
                    className={`flex justify-between cursor-pointer p-[10px] lg:p-0  border-black/10 dark:border-white/10 ${
                      episode.isRead
                        ? "bg-[#eeeeee] dark:bg-[#363636]"
                        : "bg-white/100 dark:bg-[rgba(35,35,35,1)]"
                    }
                                        ${
                                          index === 0
                                            ? "lg:rounded-t-[15px] overflow-hidden"
                                            : index === episodes.length - 1
                                            ? "lg:rounded-b-[15px] overflow-hidden"
                                            : ""
                                        }
                                        ${index === 0 ? "border" : "border-b border-x"}
                                        `}
                    key={index}
                    onClick={() => handleClickEpisode(episode)}
                  >
                    <div className="relative h-fit w-[90px] lg:w-[160px]">
                      <img
                        src={episode.avatar}
                        alt={episode.title}
                        loading="lazy"
                        className="min-w-[90px] h-[54px] lg:min-w-[160px] lg:h-[96px] object-cover rounded-[5px] lg:rounded-none"
                      />
                      {episode.paymentType !== EWebtoonEpisodePaymentType.FREE &&
                        !episode.isBuyed && (
                          <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.4)] flex items-center justify-center rounded-[5px] lg:rounded-none">
                            <div className="w-[22px] h-[27px]">
                              <TheLockIcon />
                            </div>
                          </div>
                        )}
                      {isMobile && episode.isUp && (
                        <div className="absolute top-0 right-0 w-[26px] h-[18px] font-extrabold bg-[rgba(228,45,37,1)] text-white/90 flex items-center justify-center rounded-[999px] border-[1px] border-white text-[10px]">
                          Up
                        </div>
                      )}
                    </div>
                    <div className="flex w-full">
                      <div className="flex justify-center items-center w-[70px] lg:w-[140px] h-full">
                        <div
                          className={`${
                            episode.episodeNumber
                              ? "text-[16px] lg:text-[30px]"
                              : "text-[12px] lg:text-[18px]"
                          } px-2 font-semibold text-black/90 dark:text-white/90 line-clamp-1`}
                        >
                          {Number(episode.episodeNumber) || episode.episodeString}
                        </div>
                      </div>
                      <div className="flex justify-center items-center gap-2">
                        <div className="text-[14px] lg:text-[18px] text-black/90 dark:text-white/90 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[120px] lg:max-w-[300px] lg:w-full">
                          {shortenString({
                            str: episode.title,
                            maxLength: 40,
                          })}
                        </div>
                        {!isMobile && episode.isUp && (
                          <div className="text-[12px] font-black text-[rgba(238,49,47,1)]">Up</div>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-center items-center min-w-[70px] lg:min-w-[120px] text-black/90 dark:text-white/90">
                      {textShowHandle(episode)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {isFetchingEpisodes && (
              <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
                <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }, [isFetching, isFetchingEpisodes, comic, episodes, isMobile]);

  return <>{renderBody()}</>;
};

export default ComicDetailComponent;
