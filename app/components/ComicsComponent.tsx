import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ESortByMyLibraryComics,
  EWebtoonComic,
  EWebtoonComicListByGenre,
  EWebtoonEpisode,
  EWebtoonEpisodePaymentType,
  TWebtoonComicsClassification,
  TWebtoonComicsDay,
  TWebtoonComicsTabOptions,
} from "../classes/Comic";
import { EToken_Type, EUserSyncStatus, TUserProfile } from "../classes/User";
import { ROUTER } from "../constants/route";
import { comicSliceActions } from "../features/comic/comicSlice";
import { modalSliceActions } from "../features/modal/modal";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import useDebounce from "../hooks/useDebounce";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import comicApi from "../services/query/endpoints/comic";
import userApi from "../services/query/endpoints/user";
import { Button } from "./bases/Button";
import SelectBox from "./bases/SelectBox";
import SliderBanner from "./comic/SliderBanner";
import { getUserBalanceAndAvailable } from "./ComicDetailComponent";
import ArrowSliderIcon from "./icons/ArrowSliderIcon";
import SiteComicEmptyIcon from "./icons/SiteComicEmptyIcon";
import SearchIcon from "./icons/SearchIcon";
import { InputSearchWebtoonComics } from "./InputSearchWebtoonComics";
import classNames from "classnames";
import { EEventPartnerSite } from "../classes/Event";
import { linkConnectToToomics } from "../constants/key";
import systemApi from "../services/query/endpoints/system";

export const capitalFirstLetter = (word: string) => {
  const capitalized = word.charAt(0).toUpperCase() + word.slice(1);
  return capitalized;
};

export const getDay = (): TWebtoonComicsDay => {
  const d = new Date();
  let dayText;
  switch (d.getDay()) {
    case 0:
      dayText = TWebtoonComicsDay.SUN;
      break;
    case 1:
      dayText = TWebtoonComicsDay.MON;
      break;
    case 2:
      dayText = TWebtoonComicsDay.TUE;
      break;
    case 3:
      dayText = TWebtoonComicsDay.WED;
      break;
    case 4:
      dayText = TWebtoonComicsDay.THU;
      break;
    case 5:
      dayText = TWebtoonComicsDay.FRI;
      break;
    case 6:
      dayText = TWebtoonComicsDay.SAT;
      break;
  }
  return dayText || TWebtoonComicsDay.SUN;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const genreCorlor = [
  {
    title: "romance",
    value: "text-[rgba(255,88,188,1)]",
  },
  {
    title: "fantasy",
    value: "text-[rgba(0,201,201,1)]",
  },
  {
    title: "drama",
    value: "text-[rgba(255,107,0,1)]",
  },
  {
    title: "action",
    value: "text-[rgba(88,85,255,1)]",
  },
  {
    title: "sci-fi",
    value: "text-[rgba(134,77,255,1)]",
  },
  {
    title: "comedy",
    value: "text-[rgba(0,184,40,1)]",
  },
  {
    title: "thriller",
    value: "text-[rgba(255,47,60,1)]",
  },
  {
    title: "sports",
    value: "text-[rgba(0,78,169,1)]",
  },
  {
    title: "horror",
    value: "text-[rgba(173,89,89,1)]",
  },
];

const getColorGenre = (genreTitle: string) => {
  const genre = genreCorlor.find((e) => e.title === genreTitle.toLowerCase());
  return genre ? genre?.value : "text-black/50 dark:text-white/50";
};

const ComicsComponent = () => {
  const authState = useAppSelector((state) => state.auth);
  const sevenDaysAgo = moment().subtract(7, "days");
  const { theme } = useAppSelector((state) => state.accessibility);
  const [isMobileDefault] = useWindowResizeMobile();
  const [isMobile] = useWindowResizeMobile(768);
  const [isUnderLg] = useWindowResizeMobile(1024);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const { tabComics } = useAppSelector((state) => state.comic);

  const uProfile = useRef<TUserProfile>();
  useEffect(() => {
    uProfile.current = userProfile;
  }, [userProfile]);

  const router = useRouter();
  const dispatch = useAppDispatch();

  const [getSystemSettingData] = systemApi.useLazyGetSystemSettingDataQuery();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [getBannerMenuComicsQuery, { isFetching: isFetching8 }] =
    comicApi.useLazyGetBannerMenuComicsQuery();
  const [getRecentlyReadComics, { isFetching: isFetching1 }] =
    comicApi.useLazyGetRecentlyReadComicsQuery();
  const [getTodayPickComics, { isFetching: isFetching2 }] =
    comicApi.useLazyGetTodayPickComicsQuery();
  const [getPopularComics, { isFetching: isFetching3 }] = comicApi.useLazyGetPopularComicsQuery();
  const [getRecommendationComics, { isFetching: isFetching4 }] =
    comicApi.useLazyGetRecommendationComicsQuery();
  const [getComicsByGenres, { isFetching: isFetching5 }] = comicApi.useLazyGetComicsByGenresQuery();
  const [getMyLibraryComics, { isFetching: isFetching6 }] =
    comicApi.useLazyGetMyLibraryComicsQuery();
  const [getPartneredToomicsComics, { isFetching: isFetching7 }] =
    comicApi.useLazyGetPartneredToomicsComicsQuery();
  const [handleBuyEpisode, { isSuccess, isError }] = comicApi.useBuyEpisodeMutation();
  const [getEpisode] = comicApi.useLazyGetEpisodeQuery();

  const [isShowToomicsComics, setIsShowToomicsComics] = useState<boolean>(false);
  const [comicSearchList, setComicSearchList] = useState<EWebtoonComic[]>([]);
  const [bannerComicList, setBannerComicList] = useState<EWebtoonComic[]>([]);
  const [recentlyReadComicList, setRecentlyReadComicList] = useState<EWebtoonComic[]>([]);
  const [todayPickComicList, setTodayPickComicList] = useState<EWebtoonComic[]>([]);
  const [popularComicList, setPopularComicList] = useState<EWebtoonComic[]>([]);
  const [partneredToomicsComicList, setPartneredToomicsComicList] = useState<EWebtoonComic[]>([]);
  const [recommendationComicList, setRecommendationComicList] = useState<EWebtoonComic[]>([]);

  const [comicListbyGenres, setComicListbyGenres] = useState<EWebtoonComicListByGenre[]>([]);
  const [comicListMyLibrary, setComicListMyLibrary] = useState<EWebtoonComic[]>([]);

  const [pagePartneredToomics, setPagePartneredToomics] = useState(1);
  const [pageRecommend, setPageRecommend] = useState(1);
  const [pagePopular, setPagePopular] = useState(1);
  const [pageMyLibrary, setPageMyLibrary] = useState(1);

  const [totalMyLibrary, setTotalMyLibrary] = useState(0);

  const [totalPagePartneredToomics, setTotalPagePartneredToomics] = useState(1);
  const [totalPageRecommend, setTotalPageRecommend] = useState(1);
  const [totalPagePopular, setTotalPagePopular] = useState(1);
  const [totalPageMyLibrary, setTotalPageMyLibrary] = useState(1);

  const [limit] = useState(isMobileDefault ? 4 : 10);
  const [redirectUrl, setRedirectUrl] = useState("");

  const [sortByMyLibrary, setSortByMyLibrary] = useState<ESortByMyLibraryComics>(
    ESortByMyLibraryComics.RECENTLY_READ,
  );

  const isNotConnectedToToomics =
    userProfile?.syncStatus === EUserSyncStatus.NONE ||
    (userProfile?.syncStatus == EUserSyncStatus.PENDING &&
      userProfile.userToomics?.directionFrom === "toothree" &&
      !userProfile.userToomics.userToomicsId);

  const [keyword, setKeyword] = useState<string>("");
  const keywordDebounce = useDebounce(keyword, 200);

  const isFetching =
    isFetching1 ||
    isFetching2 ||
    isFetching3 ||
    isFetching4 ||
    isFetching5 ||
    isFetching6 ||
    isFetching7 ||
    isFetching8;
  const [isShowSearchMobile, setIsShowSearchMobile] = useState<boolean>(false);

  const tabOptions = authState.isAuth
    ? [
        {
          label: TWebtoonComicsTabOptions.HOME.toUpperCase(),
          value: TWebtoonComicsTabOptions.HOME,
        },
        {
          label: TWebtoonComicsTabOptions.POPULAR.toUpperCase(),
          value: TWebtoonComicsTabOptions.POPULAR,
        },
        {
          label: "MY LIBRARY",
          value: TWebtoonComicsTabOptions.MY_LIBRARY,
        },
      ]
    : [
        {
          label: TWebtoonComicsTabOptions.HOME.toUpperCase(),
          value: TWebtoonComicsTabOptions.HOME,
        },
        {
          label: TWebtoonComicsTabOptions.POPULAR.toUpperCase(),
          value: TWebtoonComicsTabOptions.POPULAR,
        },
      ];

  const sortByMyLibraryOptions = [
    {
      label: "Recently Read",
      value: ESortByMyLibraryComics.RECENTLY_READ,
    },
    {
      label: "Recently Updated",
      value: ESortByMyLibraryComics.RECENTLY_UPDATED,
    },
  ];

  const RenderInputSearch = ({ className }: { className?: string }) => {
    return (
      <InputSearchWebtoonComics
        className={className}
        placeholder="Search Comics/Authors"
        handleOnSearchChanged={(e) => {
          setKeyword(e);
          if (!tabComics || tabComics === TWebtoonComicsTabOptions.HOME) {
            if (tabComics === TWebtoonComicsTabOptions.HOME) {
              handleChangeTabOption("");
            }
            setPageRecommend(1);
          } else if (tabComics === TWebtoonComicsTabOptions.POPULAR) {
            setPagePopular(1);
          } else {
            setPageMyLibrary(1);
          }
        }}
        defaultValueOptions={{
          keyword: keywordDebounce || "",
        }}
      />
    );
  };

  useEffect(() => {
    if (authState.isAuth) {
      getRecentlyReadComics(undefined).then((res) => {
        if (res.data) {
          setRecentlyReadComicList(res?.data?.data as EWebtoonComic[]);
        }
      });
    }

    getSystemSettingData(undefined).then((res) => {
      if (res.data) {
        setIsShowToomicsComics(res?.data?.data?.isShowToomicsComics || false);
      }
    });
    getBannerMenuComicsQuery(undefined).then((res) => {
      if (res.data) {
        setBannerComicList(res?.data?.data as EWebtoonComic[]);
      }
    });
    getTodayPickComics(undefined).then((res) => {
      if (res.data) {
        setTodayPickComicList(res?.data?.data as EWebtoonComic[]);
      }
    });
    getPartneredToomicsComics({ page: pagePartneredToomics, limit }).then((res) => {
      if (res.data) {
        setPartneredToomicsComicList(res?.data?.data as EWebtoonComic[]);
        setTotalPagePartneredToomics(res.data.totalPage);
      }
    });
    getPopularComics({ page: pagePopular, limit }).then((res) => {
      if (res.data) {
        setPopularComicList(res?.data?.data as EWebtoonComic[]);
        setTotalPagePopular(res.data.totalPage);
      }
    });
    getComicsByGenres(undefined).then((res: any) => {
      if (res.data) {
        setComicListbyGenres(res?.data?.data as EWebtoonComicListByGenre[]);
      }
    });
    getRecommendationComics({ page: pageRecommend, limit }).then((res) => {
      if (res.data) {
        setRecommendationComicList(res?.data?.data as EWebtoonComic[]);
        setTotalPageRecommend(res.data.totalPage);
      }
    });
  }, []);

  useEffect(() => {
    if (authState.isAuth) {
      setPageMyLibrary(1);
      getMyLibraryComics({
        page: pageMyLibrary,
        limit,
        sortBy: sortByMyLibrary,
      }).then((res: any) => {
        if (res.data) {
          setComicListMyLibrary(res?.data?.data as EWebtoonComic[]);
          setTotalMyLibrary(res.data.total);
          setTotalPageMyLibrary(res.data.totalPage);
        }
      });
    }
  }, [sortByMyLibrary]);

  useEffect(() => {
    if (!tabComics && keywordDebounce) {
      getRecommendationComics({
        page: 1,
        limit: isMobileDefault ? 4 : 5,
        search: keywordDebounce,
      }).then((res) => {
        if (res.data) {
          setComicSearchList(res?.data?.data as EWebtoonComic[]);
        }
      });
    } else if (tabComics === TWebtoonComicsTabOptions.POPULAR) {
      setPagePopular(1);
      getPopularComics({ page: pagePopular, limit, search: keywordDebounce }).then((res) => {
        if (res.data) {
          setPopularComicList(res?.data?.data as EWebtoonComic[]);
          setTotalPagePopular(res.data.totalPage);
        }
      });
    } else if (tabComics === TWebtoonComicsTabOptions.MY_LIBRARY && authState.isAuth) {
      setPageMyLibrary(1);
      getMyLibraryComics({
        page: pageMyLibrary,
        limit,
        search: keywordDebounce,
        sortBy: sortByMyLibrary,
      }).then((res: any) => {
        if (res.data) {
          setComicListMyLibrary(res?.data?.data as EWebtoonComic[]);
          setTotalMyLibrary(res.data.total);
          setTotalPageMyLibrary(res.data.totalPage);
        }
      });
    }
  }, [keywordDebounce]);

  const listRef = useRef<HTMLDivElement>(null);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }

    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  useEffect(() => {
    const onScroll = async () => {
      if (isBottom(listRef) && !isFetching) {
        await sleep(100);
        if (
          tabComics === TWebtoonComicsTabOptions.HOME &&
          pagePartneredToomics < totalPagePartneredToomics &&
          isShowToomicsComics
        ) {
          setPagePartneredToomics(pagePartneredToomics + 1);
        } else if (
          tabComics === TWebtoonComicsTabOptions.HOME &&
          pageRecommend < totalPageRecommend
        ) {
          setPageRecommend(pageRecommend + 1);
        } else if (
          tabComics === TWebtoonComicsTabOptions.POPULAR &&
          pagePopular < totalPagePopular
        ) {
          setPagePopular(pagePopular + 1);
        } else if (
          tabComics === TWebtoonComicsTabOptions.MY_LIBRARY &&
          pageMyLibrary < totalPageMyLibrary &&
          authState.isAuth
        ) {
          setPageMyLibrary(pageMyLibrary + 1);
        }
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [
    authState.isAuth,
    isShowToomicsComics,
    tabComics,
    pageRecommend,
    pagePopular,
    pageMyLibrary,
    totalPageRecommend,
    totalPagePopular,
    totalPageMyLibrary,
    isBottom,
    dispatch,
    isFetching,
  ]);

  useEffect(() => {
    if (pagePartneredToomics > 1 && tabComics === TWebtoonComicsTabOptions.HOME) {
      getPartneredToomicsComics({ page: pagePartneredToomics, limit }).then((res) => {
        if (res.data) {
          setPartneredToomicsComicList(
            (pre) => [...pre, ...(res?.data?.data ?? [])] as EWebtoonComic[],
          );
          setTotalPagePartneredToomics(res.data.totalPage);
        }
      });
    }
  }, [pagePartneredToomics]);

  useEffect(() => {
    if (pageRecommend > 1 && tabComics === TWebtoonComicsTabOptions.HOME) {
      getRecommendationComics({ page: pageRecommend, limit }).then((res) => {
        if (res.data) {
          setRecommendationComicList(
            (pre) => [...pre, ...(res?.data?.data ?? [])] as EWebtoonComic[],
          );
          setTotalPageRecommend(res.data.totalPage);
        }
      });
    }
  }, [pageRecommend]);

  useEffect(() => {
    if (pagePopular > 1 && tabComics === TWebtoonComicsTabOptions.POPULAR) {
      getPopularComics({ page: pagePopular, limit, search: keywordDebounce }).then((res) => {
        if (res.data) {
          setPopularComicList((pre) => [...pre, ...(res?.data?.data ?? [])] as EWebtoonComic[]);
          setTotalPagePopular(res.data.totalPage);
        }
      });
    }
  }, [pagePopular]);

  useEffect(() => {
    if (
      pageMyLibrary > 1 &&
      tabComics === TWebtoonComicsTabOptions.MY_LIBRARY &&
      authState.isAuth
    ) {
      getMyLibraryComics({
        page: pageMyLibrary,
        limit,
        search: keywordDebounce,
        sortBy: sortByMyLibrary,
      }).then((res: any) => {
        if (res.data) {
          setComicListMyLibrary((pre) => [...pre, ...(res?.data?.data ?? [])] as EWebtoonComic[]);
          setTotalMyLibrary(res.data.total);
          setTotalPageMyLibrary(res.data.totalPage);
        }
      });
    }
  }, [pageMyLibrary]);

  const handleChangeTabOption = (value: TWebtoonComicsTabOptions | string) => {
    window.scrollTo(0, 0);
    dispatch(comicSliceActions.changeTabComics(value));
  };

  const handleClickEpisode = (episode: EWebtoonEpisode) => {
    if (!uProfile || !uProfile.current) return;

    const { userBalance, userAvailable } = getUserBalanceAndAvailable(
      uProfile.current,
      episode.paymentType as any,
    );

    if (userAvailable.isLessThan(episode.amount) || userBalance.isLessThan(episode.amount)) {
      const dataBalanceReverse = getUserBalanceAndAvailable(
        uProfile.current,
        episode.paymentType === EWebtoonEpisodePaymentType.GT ? EToken_Type.RT : EToken_Type.GT,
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
          }),
        );
      } else {
        handleBuyEpisode({
          id: episode.id,
        });
      }
    }
  };

  const handleRedirectEpisode = (comic: EWebtoonComic) => {
    if (comic?.continueReadingEpisode) {
      getEpisode({ id: Number(comic?.continueReadingEpisode?.id) }).then((res: any) => {
        if (res?.data) {
          router.push(
            `${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${comic?.continueReadingEpisode?.id}`,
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
        }),
      );
    } else {
      getEpisode({ id: Number(comic?.firstEpisode?.id) }).then((res: any) => {
        if (res?.data) {
          router.push(`${ROUTER.WEBTOON}/episode?comic=${comic?.id}&id=${comic?.firstEpisode?.id}`);
        } else if (res?.error?.data?.type === "webtoon/not-have-access") {
          handleClickEpisode(comic?.firstEpisode as any);
        }
      });
    }
  };

  useEffect(() => {
    if (isSuccess) {
      getUserProfile(undefined);
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Purchased episode successfully",
          description: "You have successfully purchased the episode comic.",
        }),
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
        }),
      );
    }
  }, [isError, dispatch]);

  const handleGoToComicDetail = async (comic: EWebtoonComic) => {
    if (comic.landingSite === EEventPartnerSite.TOOTHREE) {
      router.push(`${ROUTER.WEBTOON}?id=${comic.id}`);
    } else {
      const url = isNotConnectedToToomics
        ? new URL(linkConnectToToomics as string)
        : new URL(comic.link);

      url.searchParams.append("pid", "flickrz");
      url.searchParams.append("relationUuid", userProfile?.userToomics?.relationUuid || "");
      url.searchParams.append("userSightnId", userProfile?.id.toString() || "");

      window.open(url.href, "_blank");
    }
  };

  const DisplayNoComics = useCallback(() => {
    return (
      <div className="flex flex-col flex-grow justify-center items-center mt-[10px] md:mt-[30px] h-[200px] md:h-[465px]">
        <Image
          src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
          alt=""
          height={isMobile ? "80px" : "150px"}
          width={isMobile ? "80px" : "150px"}
        />
        <div className="text-h6 dark:text-white/30 text-black/30 mt-2">No comics</div>
      </div>
    );
  }, [isMobile]);

  const DisplayLoading = () => {
    return (
      <div className="flex flex-col flex-grow justify-center items-center h-[80vh]">
        <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
      </div>
    );
  };

  const DisplayItem = useCallback(
    ({
      comic,
      isRedirect = false,
      isMobileOneCol = false,
    }: {
      comic: EWebtoonComic;
      isRedirect?: boolean;
      isMobileOneCol?: boolean;
    }) => {
      return (
        <div
          className={`${
            !isRedirect && !isMobileOneCol
              ? "h-[315px] sm:h-[415px]"
              : !isRedirect && isMobileOneCol
                ? "h-[419px] sm:h-[415px]"
                : isRedirect && isMobileOneCol
                  ? "h-[469px] sm:h-[465px]"
                  : ""
          }
                    ${isMobileOneCol ? "max-w-[335px]" : "max-w-[162px]"}
                    ${!isRedirect && "lg:hover:scale-[1.04] transition-all"}
                    mx-auto flex flex-col w-full sm:max-w-[228px] bg-white dark:bg-[rgba(35,35,35,1)] items-center justify-center rounded-[10px] overflow-hidden cursor-pointer`}
        >
          <div
            className="w-full h-full"
            onClick={() => {
              if (isRedirect) return;
              handleGoToComicDetail(comic);
            }}
          >
            <div className="border-black/10 dark:border-white/10">
              <div
                className={`${
                  isMobileOneCol ? "aspect-[335/303] md:aspect-[228/324]" : "aspect-[228/324]"
                } relative`}
              >
                <img
                  src={
                    isMobileOneCol && isUnderLg
                      ? comic.imageMobileThumbnail
                      : comic.imagePcThumbnail
                  }
                  alt={comic.title}
                  loading="lazy"
                  className={"h-full w-full"}
                  onClick={() => {
                    if (!isRedirect) return;
                    handleGoToComicDetail(comic);
                  }}
                />
                {comic.isUp && (
                  <div
                    className={"absolute bottom-[3px] xs:bottom-[10px] right-[6px] xs:right-[10px] w-[30px] h-[30px] text-[10px] font-extrabold bg-[rgba(238,49,47,1)] text-white/90 flex items-center justify-center rounded-full"}
                  >
                    UP
                  </div>
                )}
                {comic.classification.includes(TWebtoonComicsClassification.NEW) &&
                  moment(comic.expectedReleaseDate).diff(moment(sevenDaysAgo)) > 0 && (
                    <div
                      className={`absolute right-[6px] xs:right-[10px] w-[30px] h-[30px] text-[10px] font-extrabold bg-[rgba(149,255,123,1)] text-black/90 flex items-center justify-center rounded-full 
                                            ${
                                              comic.isUp
                                                ? "bottom-[26px] xs:bottom-[34px]"
                                                : "bottom-[3px] xs:bottom-[10px]"
                                            }`}
                    >
                      NEW
                    </div>
                  )}
              </div>

              <div
                className={`${
                  isMobileOneCol ? "pt-[15px] px-[20px] pb-[20px] md:p-[15px]" : "p-[15px]"
                }`}
              >
                <div
                  className={`${
                    isMobileOneCol
                      ? "text-[20px] leading-[26px] md:text-[15px] md:leading-[20px]"
                      : "text-[15px] leading-[20px]"
                  }  md:text-[16px] font-bold text-black/90 dark:text-white/90 line-clamp-1 text-ellipsis`}
                  onClick={() => {
                    if (!isRedirect) return;
                    handleGoToComicDetail(comic);
                  }}
                >
                  {comic.title}
                </div>
                <div
                  className={`flex justify-between items-center ${
                    isMobileOneCol ? "mt-[30px] md:mt-[20px]" : "mt-[20px]"
                  }`}
                >
                  <div
                    className={`${
                      isMobileOneCol
                        ? "text-[18px] leading-[23px] md:text-[14px] md:leading-[18px]"
                        : "text-[14px] leading-[18px]"
                    }  font-medium line-clamp-1 text-ellipsis ${getColorGenre(
                      comic.webtoonGenre.title,
                    )}`}
                  >
                    {comic.webtoonGenre.title}
                  </div>
                  {comic.landingSite === EEventPartnerSite.TOOTHREE && (
                    <div
                      className={`${
                        isMobileOneCol
                          ? "text-[14px] leading-[14px] md:text-[11px] md:leading-[11px]"
                          : "text-[11px] leading-[11px]"
                      }  px-[10px] py-[3px] text-black/50 dark:text-white/50 bg-black/[0.06] dark:bg-white/[0.06] rounded-[10px]`}
                    >
                      {!!comic.countReadEpisodes &&
                        comic.countReadEpisodes > 0 &&
                        `${comic.countReadEpisodes}/`}
                      {comic.countEpisodes}
                    </div>
                  )}
                </div>

                {isRedirect && (
                  <div className="mt-[10px] w-full">
                    {comic.landingSite === EEventPartnerSite.TOOTHREE ? (
                      <Button
                        disabled={!comic?.firstEpisode && !comic.recentlyReadEpisodeId}
                        className={` ${
                          comic?.recentlyReadEpisodeId
                            ? "bg-[#E42D25] text-white"
                            : "bg-[#F9E0E1] text-[#E42D25]"
                        } w-full h-[40px] rounded-[10px] text-[16px] font-semibold  disabled:bg-[#E6E6E6] disabled:text-[#555] disabled:dark:bg-[#595B5F] disabled:dark:text-white/30 disabled:cursor-not-allowed`}
                        onClick={() => handleRedirectEpisode(comic)}
                      >
                        {comic?.recentlyReadEpisodeId ? "Continue Reading" : "First Episode"}
                      </Button>
                    ) : (
                      <Button
                        className="bg-[#E42D25] text-white w-full h-[40px] rounded-[10px] text-[16px] font-semibold"
                        onClick={() => handleGoToComicDetail(comic)}
                      >
                        Continue Reading
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    },
    [router, isUnderLg],
  );

  const DisplayEmptyItems = useCallback(
    ({
      isGenEmptyItems,
      lengthItem,
      mobileMaxLength,
      pcMaxLength,
    }: {
      isGenEmptyItems: boolean;
      lengthItem: number;
      mobileMaxLength: number;
      pcMaxLength: number;
    }) => {
      const maxItems = isUnderLg ? mobileMaxLength : pcMaxLength;

      if (isGenEmptyItems && lengthItem < maxItems) {
        const iterations = Array.from({ length: maxItems - lengthItem }, (_, index) => index);
        return (
          <>
            {iterations.map((e) => (
              <div
                key={e + 100}
                className=" mx-auto flex justify-center items-center w-full max-w-[162px] sm:max-w-[228px] h-[315px] sm:h-[415px] bg-white dark:bg-[rgba(35,35,35,1)] rounded-[10px]"
              >
                <div className="w-[140px] h-[36px]">
                  <SiteComicEmptyIcon fill={theme === "dark" ? "white" : "black"} />
                </div>
              </div>
            ))}
          </>
        );
      }
      return <></>;
    },
    [theme, isUnderLg],
  );

  const DisplayComicsListHome = useCallback(
    ({
      title,
      comics,
      iconUrl,
      onHandleClick,
      isGenEmptyItems = true,
      mobileMaxLength = 4,
      pcMaxLength = 5,
    }: {
      title: string;
      comics: EWebtoonComic[];
      iconUrl: string;
      onHandleClick?(): void;
      isGenEmptyItems?: boolean;
      mobileMaxLength?: number;
      pcMaxLength?: number;
    }) => {
      return (
        <div className="mb-[40px]">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex justify-start gap-[5px]">
                {iconUrl && (
                  <div className="w-[20px] h-[26px] pt-1 items-center">
                    <img src={iconUrl} loading="lazy" alt="" className="w-full h-full" />
                  </div>
                )}
                <div className="font-semibold text-[20px] leading-[26px] lg:text-[25px] lg:leading-[32px] text-black/90 dark:text-white/90">
                  {title}
                </div>
              </div>
            </div>
            {onHandleClick && (
              <div
                className="bg-grey border border-black/20 dark:border-[rgba(78,81,86,1)] bg-white dark:bg-[rgba(35,35,35,1)] rounded-[8px] cursor-pointer"
                onClick={onHandleClick}
              >
                <div className="px-[16px] py-[14px]">
                  <ArrowSliderIcon className="fill-black dark:fill-white w-[6px] h-[10px]" />
                </div>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 max-w-[1200px] gap-[10px] lg:gap-[15px] mt-[15px]">
            {comics.map((comic, index) => (
              <DisplayItem comic={comic} key={index} />
            ))}
            <DisplayEmptyItems
              isGenEmptyItems={isGenEmptyItems}
              lengthItem={comics?.length}
              mobileMaxLength={mobileMaxLength}
              pcMaxLength={pcMaxLength}
            />
          </div>
        </div>
      );
    },
    [DisplayEmptyItems, DisplayItem],
  );

  const DisplayComicsListNormal = useCallback(
    ({
      comics,
      isRedirect,
      isMobileOneCol,
      customClass,
    }: {
      comics: EWebtoonComic[];
      isRedirect?: boolean;
      isMobileOneCol?: boolean;
      customClass?: string;
    }) => {
      return (
        <div
          className={`grid ${
            isMobileOneCol ? "grid-cols-1 gap-[20px]" : "grid-cols-2 gap-[10px]"
          } md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 max-w-[1200px] lg:gap-[15px] ${
            customClass || ""
          }`}
        >
          {comics.map((comic, index) => (
            <DisplayItem
              comic={comic}
              key={index}
              isRedirect={isRedirect}
              isMobileOneCol={isMobileOneCol}
            />
          ))}
        </div>
      );
    },
    [isUnderLg],
  );

  return (
    <div className="container max-w-7xl mx-auto pt-2 pb-[10px] md:pt-[15px] md:pb-[60px]">
      <div className="px-[15px] 2xl:px-10">
        <div
          className={`flex items-center justify-between h-[50px] gap-6 lg:gap-0 ${
            !isMobile ? "border-b-[1px] dark:border-white/10 border-[#0000001A]" : ""
          }`}
        >
          <div
            className={`flex justify-between gap-3 sm:gap-5 font-bold text-[14px] sm:text-[18px] pt-[15px] md:pt-[10px] 
                        ${isMobile ? "w-full" : ""}`}
          >
            {tabOptions.map((tabOption, index) => (
              <div
                className={`text-center ${
                  tabOption.value === tabComics
                    ? "text-black/90 dark:text-white/90"
                    : "text-black/50 dark:text-white/50"
                } 
                                cursor-pointer
                            `}
                key={index}
                onClick={() => handleChangeTabOption(tabOption.value)}
              >
                <div>{tabOption.label}</div>
                {tabOption.value === tabComics && (
                  <div className="h-1 w-full bg-black/100 dark:bg-white/90 mt-2 transition-all ease-in"></div>
                )}
              </div>
            ))}
          </div>
          {isMobile && (
            <div
              className="py-[8px] px-[10px] bg-[rgba(0,0,0,0.06)] dark:bg-[rgba(255,255,255,0.1)] rounded-[10px]"
              onClick={() => setIsShowSearchMobile((pre) => !pre)}
            >
              <div className="w-[24px] h-[24px]">
                <SearchIcon className="dark:fill-gray-3/[.83] fill-black/20" />
              </div>
            </div>
          )}

          {!isMobile && <div>{RenderInputSearch({ className: "w-full" })}</div>}
        </div>

        {isMobile && isShowSearchMobile && (
          <div className="mt-[10px]">{RenderInputSearch({ className: "w-full" })}</div>
        )}
      </div>

      <div ref={listRef}>
        {!tabComics ? (
          <div className="px-[20px] 2xl:px-10">
            {isFetching && pageRecommend === 1 ? (
              <DisplayLoading />
            ) : comicSearchList.length > 0 ? (
              <div className="mb-[30px] md:mb-[40px] md:pt-[40px] md:pb-[30px]">
                <DisplayComicsListNormal
                  comics={comicSearchList.slice(0, isMobileDefault ? 4 : 5)}
                  customClass="mt-[15px]"
                  isRedirect
                  isMobileOneCol
                />
              </div>
            ) : (
              <DisplayNoComics />
            )}

            <div className="border-b-[1px] dark:border-white/10 border-[#0000001A] mb-[20px] md:mb-[30px]"></div>

            <DisplayComicsListHome
              title="Recommendations"
              comics={recommendationComicList.slice(0, isMobileDefault ? 4 : 5)}
              iconUrl="/👍🏼.png"
            />
          </div>
        ) : tabComics === TWebtoonComicsTabOptions.HOME ? (
          <>
            <div className={classNames("px-0 2xl:px-10", "md:px-[15px]")}>
              <div
                className={classNames(
                  "mb-[70px] mt-[10px] w-full items-center",
                  "md:mt-[30px] md:mb-[90px] md:h-[555px]",
                )}
              >
                <SliderBanner
                  slides={bannerComicList}
                  handleGoToComicDetail={handleGoToComicDetail}
                />
              </div>
            </div>

            <div className="px-[20px] 2xl:px-10">
              <>
                {authState.isAuth && recentlyReadComicList.length > 0 && (
                  <DisplayComicsListHome
                    title="Recently Read"
                    comics={recentlyReadComicList.slice(0, isUnderLg ? 2 : 5)}
                    iconUrl={"/😄.png"}
                    onHandleClick={() => handleChangeTabOption(TWebtoonComicsTabOptions.MY_LIBRARY)}
                    mobileMaxLength={2}
                  />
                )}
                <DisplayComicsListHome
                  title="Today's Pick"
                  comics={todayPickComicList.slice(0, isUnderLg ? 4 : 5)}
                  iconUrl="/☀️.png"
                />
                <DisplayComicsListHome
                  title="Popular"
                  comics={popularComicList.slice(0, isUnderLg ? 4 : 5)}
                  iconUrl="/❤️_🔥.png"
                  onHandleClick={() => handleChangeTabOption(TWebtoonComicsTabOptions.POPULAR)}
                />
                {comicListbyGenres.length > 0 &&
                  comicListbyGenres.map((comicListbyGenre, index) => {
                    return (
                      <DisplayComicsListHome
                        key={index}
                        title={comicListbyGenre?.webtoonGenre?.title}
                        comics={comicListbyGenre?.arrangeWebtoonComics.slice(0, isUnderLg ? 4 : 5)}
                        iconUrl="/✨.png"
                      />
                    );
                  })}

                {isShowToomicsComics && (
                  <DisplayComicsListHome
                    title="Partnered Webtoons - Toomics"
                    comics={partneredToomicsComicList}
                    iconUrl="/Toomics-symbol.png"
                    pcMaxLength={Math.ceil(partneredToomicsComicList.length / 5) * 5 || 5}
                    mobileMaxLength={Math.ceil(partneredToomicsComicList.length / 2) * 2 || 4}
                  />
                )}

                {(!isShowToomicsComics ||
                  (isShowToomicsComics &&
                    pagePartneredToomics === totalPagePartneredToomics &&
                    !isFetching7)) && (
                  <DisplayComicsListHome
                    title="Recommendations"
                    comics={recommendationComicList}
                    iconUrl="/👍🏼.png"
                    pcMaxLength={Math.ceil(recommendationComicList.length / 5) * 5 || 5}
                    mobileMaxLength={Math.ceil(recommendationComicList.length / 2) * 2 || 4}
                  />
                )}
              </>
            </div>
          </>
        ) : tabComics === TWebtoonComicsTabOptions.POPULAR ? (
          isFetching && pagePopular === 1 ? (
            <DisplayLoading />
          ) : popularComicList.length > 0 ? (
            <div className="px-[20px] 2xl:px-10 mb-[20px] mt-[10px] md:mt-[30px] md:mb-[40px]">
              <DisplayComicsListNormal comics={popularComicList} isMobileOneCol />
            </div>
          ) : (
            <DisplayNoComics />
          )
        ) : (
          <div className="px-[20px] 2xl:px-10">
            <div className="flex items-center justify-between mt-[15px]">
              <div className="text-black/70 dark:text-white/70">{totalMyLibrary} results</div>
              <div>
                <SelectBox
                  options={sortByMyLibraryOptions}
                  defaultValue={sortByMyLibrary}
                  onChange={(e) => {
                    setSortByMyLibrary(e as ESortByMyLibraryComics);
                    setPageMyLibrary(1);
                  }}
                  textClassName="leading-[22px] whitespace-nowrap"
                  customClassName="bg-white dark:bg-[#232323] w-[177px]"
                  optionHoverColorText="hover:text-[#EE312F] hover:dark:text-[#EE312F]"
                />
              </div>
            </div>

            {isFetching && pageMyLibrary === 1 ? (
              <DisplayLoading />
            ) : comicListMyLibrary.length > 0 ? (
              <DisplayComicsListNormal
                comics={comicListMyLibrary}
                isRedirect
                isMobileOneCol
                customClass="mt-[15px]"
              />
            ) : (
              <DisplayNoComics />
            )}
          </div>
        )}
      </div>

      {tabComics && isFetching && <DisplayLoading />}
    </div>
  );
};

export default ComicsComponent;
