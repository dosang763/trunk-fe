import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import Image from "next/image";
import {
  ESortByMyLibraryComics,
  EWebtoonComic,
  EWebtoonEpisode,
  EWebtoonEpisodePaymentType,
  EWebtoonResponseDailyComic,
  TDailyComicQuery,
  TWebtoonComicsClassification,
  TWebtoonComicsDay,
} from "../classes/Comic";
import comicApi from "../services/query/endpoints/comic";
import { InputSearchWebtoonComics } from "./InputSearchWebtoonComics";
import useDebounce from "../hooks/useDebounce";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import { Button } from "./bases/Button";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { EToken_Type, TUserProfile } from "../classes/User";
import { getUserBalanceAndAvailable } from "./ComicDetailComponent";
import { ROUTER } from "../constants/route";
import { modalSliceActions } from "../features/modal/modal";
import userApi from "../services/query/endpoints/user";
import SelectBox from "./bases/SelectBox";
import SearchIcon from "./icons/SearchIcon";
import { comicSliceActions } from "../features/comic/comicSlice";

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

const ComicsComponent = () => {
  const [isMobile] = useWindowResizeMobile(768);
  const [isUnderLg] = useWindowResizeMobile(1024);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const { classification } = useAppSelector((state) => state.comic);

  const uProfile = useRef<TUserProfile>();
  useEffect(() => {
    uProfile.current = userProfile;
  }, [userProfile]);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const [getComics, { isFetching: isFetchingComic }] = comicApi.useLazyGetComicsQuery();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [getMyLibraryComics, { isFetching: isFetchingMyLibraryComic }] =
    comicApi.useLazyGetMyLibraryComicsQuery();
  const [getDailyComics, { isFetching: isFetchingDailyComic }] =
    comicApi.useLazyGetDailyComicsQuery();
  const [getEpisode] = comicApi.useLazyGetEpisodeQuery();
  const [handleBuyEpisode, { isSuccess, isError }] = comicApi.useBuyEpisodeMutation();
  const [comicList, setComicList] = useState<EWebtoonComic[]>([]);
  const [dailyComics, setDailyComics] = useState<EWebtoonResponseDailyComic | undefined>();
  const [totalComic, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalComicPages, setTotalPages] = useState(1);

  const [day, setDay] = useState<string>(isUnderLg ? "all" : getDay());
  const [redirectUrl, setRedirectUrl] = useState("");
  const [keyword, setKeyword] = useState<string>("");
  const [sortByMyLibrary, setSortByMyLibrary] = useState<ESortByMyLibraryComics>(
    ESortByMyLibraryComics.RECENTLY_READ,
  );
  const keywordDebounce = useDebounce(keyword, 200);

  const isFetching = isFetchingComic || isFetchingDailyComic || isFetchingMyLibraryComic;
  const [isDaily, isMyLibrary] = [
    classification === TWebtoonComicsClassification.DAILY,
    classification === TWebtoonComicsClassification.COMPLETED,
  ];

  const [isShowSearchMobile, setIsShowSearchMobile] = useState<boolean>(false);

  const { total = 0, totalPages = 0 } = useMemo(() => {
    if (!isDaily) return { total: totalComic, totalPages: totalComicPages };

    if (!dailyComics) return {};

    let total = 0;
    let totalPages = 0;

    if (isUnderLg) {
      total = dailyComics.data[0][1];
      totalPages = Math.ceil(total / limit);
    } else {
      dailyComics.data.slice(1).forEach(([, totalPerDay, comicDay]) => {
        if (isUnderLg && day !== comicDay) return;

        total += totalPerDay;
        const pagePerDay = Math.ceil(totalPerDay / limit);

        totalPages < pagePerDay && (totalPages = pagePerDay);
      });
    }

    return { total, totalPages };
  }, [dailyComics, day, isDaily, isUnderLg, limit, totalComic, totalComicPages]);

  const classificationOptions = [
    {
      label: TWebtoonComicsClassification.DAILY.toUpperCase(),
      value: TWebtoonComicsClassification.DAILY,
    },
    {
      label: TWebtoonComicsClassification.NEW.toUpperCase(),
      value: TWebtoonComicsClassification.NEW,
    },
    {
      label: TWebtoonComicsClassification.POPULAR.toUpperCase(),
      value: TWebtoonComicsClassification.POPULAR,
    },
    {
      label: "MY LIBRARY",
      value: TWebtoonComicsClassification.COMPLETED,
    },
  ];

  const dayOptions = isUnderLg
    ? [
        {
          label: "All",
          value: "all",
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.MON),
          value: TWebtoonComicsDay.MON,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.TUE),
          value: TWebtoonComicsDay.TUE,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.WED),
          value: TWebtoonComicsDay.WED,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.THU),
          value: TWebtoonComicsDay.THU,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.FRI),
          value: TWebtoonComicsDay.FRI,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.SAT),
          value: TWebtoonComicsDay.SAT,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.SUN),
          value: TWebtoonComicsDay.SUN,
        },
      ]
    : [
        {
          label: capitalFirstLetter(TWebtoonComicsDay.MON),
          value: TWebtoonComicsDay.MON,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.TUE),
          value: TWebtoonComicsDay.TUE,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.WED),
          value: TWebtoonComicsDay.WED,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.THU),
          value: TWebtoonComicsDay.THU,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.FRI),
          value: TWebtoonComicsDay.FRI,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.SAT),
          value: TWebtoonComicsDay.SAT,
        },
        {
          label: capitalFirstLetter(TWebtoonComicsDay.SUN),
          value: TWebtoonComicsDay.SUN,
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

  const handleGetDailyComics = useCallback(
    async (params: TDailyComicQuery) =>
      getDailyComics(params).then(({ data }) => {
        if (!data) return;

        setDailyComics((prevcomics) => {
          if (params.page === 1 || !prevcomics) return data;

          const newComics = prevcomics.data.map<[EWebtoonComic[], number, TWebtoonComicsDay]>(
            ([comic], index) => {
              const [resComic, resTotal, day] = data.data[index];
              return [[...comic, ...resComic], resTotal, day];
            },
          );

          return {
            ...data,
            data: newComics,
          };
        });
      }),
    [getDailyComics],
  );

  const handleClickEpisode = (episode: EWebtoonEpisode, comic: EWebtoonComic) => {
    if (!uProfile || !uProfile.current || !comic) return;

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
          handleClickEpisode(comic?.continueReadingEpisode as any, comic);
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
          handleClickEpisode(comic?.firstEpisode as any, comic);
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

  const handleGetComics = (
    page: number,
    limit: number,
    classification: TWebtoonComicsClassification,
    sortBy: ESortByMyLibraryComics,
    search?: string,
  ) => {
    handleClearOldComics();

    if (classification === TWebtoonComicsClassification.DAILY) {
      handleGetDailyComics({ limit, page, search });
      return;
    } else if (classification === TWebtoonComicsClassification.COMPLETED) {
      getMyLibraryComics({
        page,
        limit,
        search,
        sortBy,
      }).then((res: any) => {
        if (res.data) {
          setComicList(res?.data?.data as EWebtoonComic[]);
          setTotal(res.data.total);
          setTotalPages(res.data.totalPage);
        }
      });
    } else {
      getComics({
        page,
        limit,
        classification,
        search,
      }).then((res: any) => {
        if (res.data) {
          setComicList(res?.data?.data as EWebtoonComic[]);
          setTotal(res.data.total);
          setTotalPages(res.data.totalPage);
        }
      });
    }
  };

  const renderInputSearch = useCallback(
    (className?: string) => {
      return (
        <InputSearchWebtoonComics
          className={className}
          placeholder="Search Comics/Authors"
          handleOnSearchChanged={(e) => {
            setKeyword(e);
            setPage(1);
            if (isDaily) {
              setLimit(5);
            } else {
              setLimit(20);
            }
          }}
          defaultValueOptions={{
            keyword: keywordDebounce || "",
          }}
        />
      );
    },
    [keywordDebounce, isDaily, handleGetComics],
  );

  useEffect(() => {
    handleGetComics(page, limit, classification, sortByMyLibrary, keywordDebounce);
  }, [keywordDebounce, classification, day, sortByMyLibrary]);

  const listRef = useRef<HTMLDivElement>(null);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }

    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isBottom(listRef) && page < totalPages && !isFetching) {
        setPage(page + 1);
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [page, totalPages, isBottom, dispatch, isFetching]);

  useEffect(() => {
    if (page > 1) {
      if (isDaily) {
        handleGetDailyComics({
          limit,
          page,
          search: keywordDebounce,
        });
      } else if (isMyLibrary) {
        getMyLibraryComics({
          page,
          limit,
          sortBy: sortByMyLibrary,
          search: keywordDebounce,
        }).then((res: any) => {
          if (res.data) {
            setComicList((prev) => [...prev, ...(res?.data?.data ?? [])]);
            setTotal(res.data.total);
            setTotalPages(res.data.totalPage);
          }
        });
      } else {
        getComics({
          page,
          limit,
          classification,
          search: keywordDebounce,
        }).then((res: any) => {
          if (res.data) {
            setComicList((prev) => [...prev, ...(res?.data?.data ?? [])]);
            setTotal(res.data.total);
            setTotalPages(res.data.totalPage);
          }
        });
      }
    }
  }, [page]);

  const handleClearOldComics = useCallback(() => {
    setComicList([]);
    setDailyComics(undefined);
    setTotal(0);
    setTotalPages(0);
  }, []);

  const handleChangeClassificationOption = (value: TWebtoonComicsClassification) => {
    dispatch(comicSliceActions.changeClassification(value));
    setPage(1);
    if (value === TWebtoonComicsClassification.DAILY) {
      setLimit(5);
    } else {
      setLimit(20);
    }
  };

  const handleChangeDayOption = (value: string) => {
    setDay(value);
    setPage(1);
  };

  const DisplayItem = useCallback(
    ({ comic }: { comic: EWebtoonComic }) => (
      <div className="flex flex-col items-center justify-center mb-[40px]">
        <div
          className={`w-full max-w-[317px] xs1:max-w-[335px]
        ${isDaily ? "sm:max-w-[162px]" : "sm:max-w-[280px]"}
        sm:max-w-[303px] cursor-pointer overflow-hidden lg:hover:scale-[1.04] transition-all`}
          onClick={() => router.push(`${ROUTER.WEBTOON}?id=${comic.id}`)}
        >
          <div className="border-black/10 dark:border-white/10 relative">
            {comic.isUp && (
              <div
                className={`absolute top-3 right-3 sm:top-0 sm:right-0 w-[36px] font-extrabold bg-[rgba(228,45,37,1)] text-white/90 flex items-center justify-center rounded-[10px] border-2 border-white text-[11px]
                        ${
                          isDaily
                            ? "sm:top-0 sm:right-0 h-[20px]"
                            : "sm:top-[10px] sm:right-[10px] h-[21px]"
                        }
                    
                    `}
              >
                UP
              </div>
            )}
            <img
              src={isUnderLg ? comic.imageMobileThumbnail : comic.imagePcThumbnail}
              alt={comic.title}
              loading="lazy"
              className={`rounded-[10px] w-full h-[303px] ${
                isDaily ? "sm:h-[230px]" : "sm:h-[400px]"
              }`}
            />
            <div className="pt-[10px] flex flex-col">
              <div
                className={`text-[20px] leading-[25px] font-bold text-black/90 dark:text-white/90 line-clamp-1 text-ellipsis
                    ${isDaily ? "sm:text-[15px] leading-[19px]" : "sm:text-[18px] leading-[23px]"}
                    `}
              >
                {comic.title}
              </div>
              <div className="pt-[5px] text-[18px] leading-[15px] sm:text-[14px] sm:leading-[18px] font-medium text-black/50 dark:text-white/50 line-clamp-1 text-ellipsis">
                {comic.webtoonGenre.title}
              </div>
            </div>
          </div>
        </div>
        {isMyLibrary && (
          <div className="mt-[10px] w-full max-w-[317px] xs1:max-w-[335px]">
            <Button
              disabled={!comic?.firstEpisode?.id && !comic.recentlyReadEpisodeId}
              className={`w-full h-[45px] rounded-[10px] text-[16px] font-semibold  disabled:bg-[#E6E6E6] disabled:text-[#555] disabled:dark:bg-[#595B5F] disabled:dark:text-white/30 disabled:cursor-not-allowed
                            ${
                              comic?.recentlyReadEpisodeId
                                ? "bg-[#E42D25] text-white"
                                : "bg-[#F9E0E1] text-[#E42D25]"
                            }
                            `}
              onClick={() => handleRedirectEpisode(comic)}
            >
              {comic?.recentlyReadEpisodeId ? "Continue Reading" : "First Episode"}
            </Button>
          </div>
        )}
      </div>
    ),
    [isDaily, isMyLibrary, isUnderLg, router],
  );

  return (
    <div className="container max-w-7xl mx-auto px-[20px] pt-[0px] pb-10 2xl:px-10 md:pt-[30px] md:pb-[60px]">
      <div className="flex items-center justify-between border-b-[1px] dark:border-white/10 border-[#0000001A] h-[50px] pl-1 gap-3 lg:gap-0">
        <div
          className={`flex justify-between gap-3 sm:gap-5 font-bold text-[14px] sm:text-[18px] pt-[15px] md:pt-[10px] 
                        ${isMobile ? "w-full" : ""}`}
        >
          {classificationOptions.map((classificationOp, index) => (
            <div
              className={`text-center ${
                classificationOp.value === classification
                  ? "text-black/90 dark:text-white/90"
                  : "text-black/50 dark:text-white/50"
              } 
                                cursor-pointer
                            `}
              key={index}
              onClick={() => handleChangeClassificationOption(classificationOp.value)}
            >
              <div>{classificationOp.label}</div>
              {classificationOp.value === classification && (
                <div className="h-1 w-full bg-black/100 dark:bg-white/90 mt-2 transition-all ease-in"></div>
              )}
            </div>
          ))}
        </div>
        {isMobile && (
          <div
            className="py-[8px] px-[10px] bg-[rgba(0,0,0,0.06)] rounded-[10px]"
            onClick={() => setIsShowSearchMobile((pre) => !pre)}
          >
            <div className="w-[24px] h-[24px]">
              <SearchIcon className="dark:fill-gray-3/[.83] fill-black/20" />
            </div>
          </div>
        )}

        {!isMobile && <div>{renderInputSearch("w-full")}</div>}
      </div>

      {isDaily && (
        <div className="flex justify-between gap-[2px] sm:gap-2 mt-[15px] md:mt-[30px]">
          {dayOptions.map((dayOp, index) => (
            <div
              key={index}
              className={`flex justify-center rounded-[10px] w-full h-[34px] min-w-[36px] ${
                dayOp.value === day
                  ? "text-white/90 bg-[rgba(228,45,37,1)]"
                  : "text-black/100 dark:text-white/100 lg:bg-black/5 lg:dark:bg-[rgba(35,35,35,1)]"
              }
                            ${dayOp.value === getDay() && "underline"} 
                            ${isUnderLg && "cursor-pointer"}`}
              onClick={() => isUnderLg && handleChangeDayOption(dayOp.value)}
            >
              <div className={"flex items-center justify-center text-[14px] sm:text-[16px]"}>
                <div>{dayOp.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isMyLibrary && (
        <div className="flex items-center justify-between mt-[15px]">
          <div className="text-black/70 dark:text-white/70">{total} results</div>
          <div>
            <SelectBox
              options={sortByMyLibraryOptions}
              defaultValue={sortByMyLibrary}
              onChange={(e) => {
                setSortByMyLibrary(e as ESortByMyLibraryComics);
                setPage(1);
              }}
              textClassName="leading-[22px] whitespace-nowrap"
              customClassName="bg-white dark:bg-[#232323] w-[177px]"
              optionHoverColorText="hover:text-[#EE312F] hover:dark:text-[#EE312F]"
            />
          </div>
        </div>
      )}

      <div className="mt-3">{isMobile && isShowSearchMobile && renderInputSearch("w-full")}</div>

      {total > 0 && (
        <div
          className={`flex flex-col min-h-[calc(100vh_-_160px)] flex-1 mt-[20px] ${
            isDaily ? "md:mt-[20px]" : isMyLibrary ? "md:mt-[15px]" : "md:mt-[30px]"
          }`}
        >
          <div
            className={`grid
                        ${
                          isDaily
                            ? "lg:grid-cols-7 lg:gap-2"
                            : "sm:grid-cols-[repeat(auto-fill,minmax(280px,5fr))] lg:gap-6"
                        }
                        `}
            ref={listRef}
          >
            {isDaily && !isUnderLg
              ? dailyComics?.data
                  .slice(1)
                  .map(([comics, , comicDay], index) => (
                    <div key={index}>
                      {(!isUnderLg || day === comicDay) &&
                        comics.map((comic, index) => <DisplayItem comic={comic} key={index} />)}
                    </div>
                  ))
              : isDaily
                ? dailyComics?.data.map(([comics, , comicDay], index) => (
                    <div key={index}>
                      {(!isUnderLg || day === comicDay) &&
                        comics.map((comic, index) => <DisplayItem comic={comic} key={index} />)}
                    </div>
                  ))
                : comicList.map((comic, index) => <DisplayItem comic={comic} key={index} />)}
          </div>
        </div>
      )}
      {total === 0 && !isFetching && (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
            alt="no-items"
            height="150px"
            width="150px"
          />
          <div className="text-h6 dark:text-white/30 text-black/30 mt-2">No items</div>
        </div>
      )}
      {isFetching && (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh]">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      )}
    </div>
  );
};

export default ComicsComponent;
