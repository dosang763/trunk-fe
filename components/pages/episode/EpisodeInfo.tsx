"use client";

import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";
import Heart24Icon from "@/public/icons/heart24.svg";

import AppButton from "@/components/base/AppButton";
import { toastError } from "@/components/base/Toast";
import LogoPlaceholder from "@/components/common/LogoPlaceholder";
import Skeleton from "@/components/common/Skeleton";
import { ContentSettingType, PAYMENT_TYPE } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useTheme } from "@/hooks/useTheme";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useRouter } from "@/i18n/routing";
import { ContentGenre } from "@/services/content/types/ContentDetail.type";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { LikeService } from "@/stores/like/likeService";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { toastMessageActions } from "@/stores/toastMessage/toastMessageSlice";
import { AxiosError } from "axios";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toSlug, getEpisodeDisplayNo } from "@/utils";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const EpisodeInfo = ({ id }: { id: string }) => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(1280);
  const { contentDetail } = useAppSelector((state) => state.content);
  const { isAuth, isActiveMyPlan, activeVip, profile, user, loginInfo } =
    useAuth();
  const { openModal } = useModal();
  const { selectImageInfo } = useSelectImageByMode();
  const { isDarkMode } = useTheme();

  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [isShowChaperPaid, setIsShowChaperPaid] = useState<boolean>(false);

  const [isMdDown] = useWindowResizeMobile(1280);
  const [isLiked, setIsLiked] = useState<boolean>(
    contentDetail?.likeInfo.isLiked || false
  );
  const [favoriteToast, setFavoriteToast] = useState<
    "added" | "removed" | null
  >(null);
  const [favoriteToastKey, setFavoriteToastKey] = useState(0);
  const [pendingLikeAction, setPendingLikeAction] = useState<
    "like" | "unlike" | null
  >(null);
  const prevIsAuthRef = useRef(isAuth);
  const justLoggedInRef = useRef(false);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const content = contentDetail?.content;
  const classification = useMemo(
    () =>
      content?.contentSettings
        .filter((i) => i.type === ContentSettingType.CLASSIFICATION)
        .map((dt) => dt?.setting?.value)
        .join(", "),
    [content?.contentSettings]
  );
  const days = useMemo(
    () =>
      content?.contentSettings
        .filter((i) => i.type === ContentSettingType.DATE)
        .map((dt) => dt?.setting?.value)
        .join(", "),
    [content?.contentSettings]
  );

  // const renderGenres = () => {
  //   if (!content?.contentGenres || content?.contentGenres.length === 0) {
  //     return null;
  //   }

  //   return (
  //     <div className="flex flex-wrap gap-1 text-[12px] md:text-[12px] font-normal md:font-medium">
  //       {content?.contentGenres.map((genre, index) => (
  //         <div key={genre?.id} className="flex items-center gap-1">
  //           <span className="text-secondary/60 dark:text-white">
  //             {genre?.genre?.name}
  //           </span>
  //           {index < content?.contentGenres.length - 1 && (
  //             <div className="min-w-[2px] max-w-[2px] min-h-[2px] max-h-[2px] bg-secondary/60 rounded-full dark:bg-neutral-gray8/60" />
  //           )}
  //         </div>
  //       ))}
  //     </div>
  //   );
  // };

  const renderGenres = () => {
    if (!content?.contentGenres || content?.contentGenres.length === 0) {
      return content?.genre?.name || null;
    }

    const validGenres = content?.contentGenres.filter(
      (item: ContentGenre) => item?.genre?.name
    );

    return validGenres.map((item: ContentGenre, index: number) => (
      <span key={item?.id} className="inline-flex items-center">
        <span
          style={{
            color: isDarkMode
              ? item?.genre?.darkColor
              : item?.genre?.lightColor,
          }}
        >
          {item?.genre?.name}
        </span>
        {index < validGenres.length - 1 && (
          <span className="mx-1.5 text-secondary/60 dark:text-neutral-gray8/60">
            •
          </span>
        )}
      </span>
    ));
  };

  const contentWatchedLastByContentId = contentDetail?.content.id
    ? contentWatchedView[contentDetail?.content.id]?.lastReadEpisode
    : null;
  const getNextEpisode = useMemo(() => {
    if (!contentWatchedLastByContentId) return;
    const currentIndex =
      contentDetail?.content?.episodes?.findIndex(
        (i) => i.id === contentWatchedLastByContentId.episodeId
      ) ?? -1;

    if (currentIndex > -1) {
      return contentDetail?.content?.episodes?.[currentIndex + 1];
    } else {
      return null;
    }
  }, [contentDetail, contentWatchedLastByContentId]);

  // Fetch content detail when user logs in to update like status
  useEffect(() => {
    if (isAuth && !prevIsAuthRef.current) {
      justLoggedInRef.current = true;
      if (content?.id) {
        dispatch(contentAsyncActions.getContentDetail({ id: content.id }));
      }
    } else if (!isAuth && prevIsAuthRef.current) {
      // Reset ref when user logs out
      justLoggedInRef.current = false;
    }
    prevIsAuthRef.current = isAuth;
  }, [isAuth, content?.id, dispatch]);

  // Show favorite toast when user logs in and content is already liked
  useEffect(() => {
    if (pendingLikeAction) {
      return;
    }

    if (
      justLoggedInRef.current &&
      isAuth &&
      contentDetail?.likeInfo.isLiked === true
    ) {
      setIsLiked(true);
      setFavoriteToast("added");
      setFavoriteToastKey((prev) => prev + 1);
      justLoggedInRef.current = false;
    }
  }, [isAuth, contentDetail?.likeInfo.isLiked, pendingLikeAction]);

  useEffect(() => {
    if (isAuth && pendingUrl) {
      if (isShowChaperPaid && (isActiveMyPlan || activeVip)) {
        router.push(pendingUrl);
        setPendingUrl(null);
        setIsShowChaperPaid(false);
      } else if (isShowChaperPaid && profile && !isActiveMyPlan) {
        handleOpenSubscriptionModal();
      } else if (!isShowChaperPaid) {
        router.push(pendingUrl);
        setPendingUrl(null);
      }
    }
  }, [
    isAuth,
    pendingUrl,
    router,
    isShowChaperPaid,
    isActiveMyPlan,
    activeVip,
    profile,
    dispatch,
  ]);

  useEffect(() => {
    if (isAuth && pendingLikeAction && content?.id) {
      justLoggedInRef.current = false;
      const executePendingAction = async () => {
        try {
          if (pendingLikeAction === "like") {
            const res = await LikeService.likeContent(content.id);
            setIsLiked(true);

            dispatch(contentAsyncActions.getContentDetail({ id: content.id }));
            setFavoriteToast("added");
            setFavoriteToastKey((prev) => prev + 1);
            setPendingLikeAction(null);
          } else if (pendingLikeAction === "unlike") {
            setIsLiked(false);

            const res = await LikeService.unlikeContent(content.id);
            dispatch(contentAsyncActions.getContentDetail({ id: content.id }));
            setFavoriteToast("removed");
            setFavoriteToastKey((prev) => prev + 1);
            setPendingLikeAction(null);
          }
        } catch (error: any) {
          const err = error as AxiosError;
          console.log("err", err);
          if (pendingLikeAction === "like") {
            setFavoriteToast("added");
            setFavoriteToastKey((prev) => prev + 1);
          } else if (pendingLikeAction === "unlike") {
            setFavoriteToast("removed");
            setFavoriteToastKey((prev) => prev + 1);
          }
          // if (err.response?.data) {
          //   toastError((err.response.data as any).message);
          // } else {
          //   toastError(err.message);
          // }
          setPendingLikeAction(null);
        }
      };

      executePendingAction();
    }
  }, [isAuth, pendingLikeAction, content?.id, dispatch]);

  const handleOpenSubscriptionModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/compactSubscription",
        propsState: {
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
            setPendingUrl(null);
          },
        },
      })
    );
  }, [dispatch]);

  const handleRedirectEpisode = useCallback(() => {
    const contentId = contentDetail?.content?.id;
    const episodes = contentDetail?.content?.episodes || [];
    const isUnauthenticated = !isAuth && !user;

    const showNoEpisodeToast = () => {
      const message = "There is no next episode.";
      toastError(message);
      dispatch(
        toastMessageActions.addToastMessage({ type: "danger", title: message })
      );
    };

    if (!contentWatchedLastByContentId) {
      const firstEpisode = episodes[0];
      if (firstEpisode) {
        // Check noneUserViewing for first episode
        if (firstEpisode.noneUserViewing === false && !isAuth) {
          const epNo = getEpisodeDisplayNo(firstEpisode);
          const pending = `/${contentId}/${toSlug(
            contentDetail?.content?.title || ""
          )}/episodes/${epNo}`;
          setPendingUrl(pending);
          if (loginInfo?.email && !isAuth) {
            dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          } else {
            dispatch(modalSliceActions.addToQueue({ type: "popup/sign-up" }));
          }
          return;
        } else {
          if (contentId && firstEpisode.id) {
            const epNo = getEpisodeDisplayNo(firstEpisode);
            router.push(
              `/${contentId}/${toSlug(
                contentDetail?.content?.title || ""
              )}/episodes/${epNo}`
            );
          }
        }

        return firstEpisode.paymentType === PAYMENT_TYPE.FREE
          ? router.push(
              `/${contentId}/${toSlug(
                contentDetail?.content?.title || ""
              )}/episodes/${getEpisodeDisplayNo(firstEpisode)}`
            )
          : handleOpenSubscriptionModal();
      } else {
        return showNoEpisodeToast();
      }
    }

    if (!getNextEpisode)
      return openModal({
        type: "popup/last-episode",
        propsState: {
          description: t("episode.last-episode-description-2"),
        },
      });

    const isPaid = getNextEpisode.paymentType === PAYMENT_TYPE.PAID;

    if (isPaid) {
      const nextNo = getEpisodeDisplayNo(getNextEpisode);
      setPendingUrl(
        `/${contentId}/${toSlug(
          contentDetail?.content?.title || ""
        )}/episodes/${nextNo}`
      );
      setIsShowChaperPaid(true);
      if (isUnauthenticated) {
        dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
        return;
      }
      if (activeVip) {
        setPendingUrl(
          `/${contentId}/${toSlug(
            contentDetail?.content?.title || ""
          )}/episodes/${nextNo}`
        );
        return;
      } else if (!isActiveMyPlan) {
        handleOpenSubscriptionModal();
      } else {
        setPendingUrl(
          `/${contentId}/${toSlug(
            contentDetail?.content?.title || ""
          )}/episodes/${nextNo}`
        );
      }
      return;
    }
    // Check noneUserViewing for next episode
    if (getNextEpisode.noneUserViewing === false && !isAuth) {
      setPendingUrl(
        `/${contentId}/${toSlug(
          contentDetail?.content?.title || ""
        )}/episodes/${getEpisodeDisplayNo(getNextEpisode)}`
      );
      if (loginInfo?.email && !isAuth) {
        dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
      } else {
        dispatch(modalSliceActions.addToQueue({ type: "popup/sign-up" }));
      }
      return;
    } else {
      if (contentId && getNextEpisode.id) {
        router.push(
          `/${contentId}/${toSlug(
            contentDetail?.content?.title || ""
          )}/episodes/${getEpisodeDisplayNo(getNextEpisode)}`
        );
      }
    }

    switch (getNextEpisode.paymentType) {
      case PAYMENT_TYPE.FREE:
        return router.push(
          `/${contentId}/${toSlug(
            contentDetail?.content?.title || ""
          )}/episodes/${getEpisodeDisplayNo(getNextEpisode)}`
        );
      case PAYMENT_TYPE.PAID:
        return handleOpenSubscriptionModal();
      default:
        return showNoEpisodeToast();
    }
  }, [
    dispatch,
    isActiveMyPlan,
    activeVip,
    getNextEpisode,
    contentDetail,
    isAuth,
    user,
  ]);

  const handleLike = async () => {
    if (!isAuth) {
      setPendingLikeAction("like");
      openModal({
        type: "popup/login",
      });
      return;
    }
    try {
      const res = await LikeService.likeContent(content?.id!);
      setIsLiked(true);
      if (res) {
        dispatch(contentAsyncActions.getContentDetail({ id: content?.id! }));
        setFavoriteToast("added");
        setFavoriteToastKey((prev) => prev + 1);
      }
    } catch (error: any) {
      const err = error as AxiosError;
      console.log("err", err);
      // if (err.response?.data) {
      //   toastError((err.response.data as any).message);
      // } else {
      //   toastError(err.message);
      // }
    }
  };

  const handleUnlike = async () => {
    if (!isAuth) {
      setPendingLikeAction("unlike");
      openModal({
        type: "popup/login",
      });
      return;
    }
    try {
      const res = await LikeService.unlikeContent(content?.id!);
      setIsLiked(false);
      if (res) {
        dispatch(contentAsyncActions.getContentDetail({ id: content?.id! }));
        setFavoriteToast("removed");
        setFavoriteToastKey((prev) => prev + 1);
      }
    } catch (error: any) {
      const err = error as AxiosError;
      console.log("err", err);
      // if (err.response?.data) {
      //   toastError((err.response.data as any).message);
      // } else {
      //   toastError(err.message);
      // }
    }
  };
  useEffect(() => {
    setIsLiked(contentDetail?.likeInfo.isLiked || false);
  }, [contentDetail]);

  return (
    <div className="relative">
      <div
        className={classNames("shrink-0 w-full xl:w-[375px]", {
          "bg-[#0C0C0D] pb-[20px]": isMobile,
        })}
      >
        <div className={"relative w-full h-full xl:rounded-[10px]"}>
          <div className="relative w-full h-auto aspect-[375/300] overflow-hidden rounded-t-[inherit] z-0">
            <Skeleton
              loading={
                !content?.imageMobile &&
                !content?.imagePc &&
                !content?.imageMobileNonAdult &&
                !content?.imagePcNonAdult
              }
              items={<LogoPlaceholder className="h-full" />}
              className="h-full relative"
            >
              {content && selectImageInfo(content) && (
                <Image
                  src={selectImageInfo(content)}
                  alt=""
                  sizes="(max-width: 375px) 100vw, (max-width: 375px) 50vw, 33vw"
                  className="w-full h-full object-cover z-0"
                  fill
                  priority
                />
              )}
            </Skeleton>
          </div>
          {/* <div
          className={classNames(
            {
              "bg-episode-detail-top-black w-full h-[197px] absolute top-[200px] left-0 z-0":
                isMobile,
            },
            {
              hidden: !isMobile,
            }
          )}
        ></div> */}
          <div
            className={classNames(
              "xl:border border-black/6 dark:border-neutral-gray8/16 xl:rounded-b-[10px]",
              {
                "mt-[-150px] relative z-1": isMobile,
              }
            )}
          >
            <div
              className={classNames("w-full xl:bg-none xl:static", {
                "bg-episode-detail-top-black min-h-[150px] rounded-b-[inherit]":
                  isMobile,
              })}
            >
              <div
                className={classNames("py-5 px-5 z-10 relative", {
                  "pb-0": isMobile,
                })}
              >
                {classification && (
                  <>
                    <div
                      className={classNames("inline text-sm font-bold  ", {
                        "text-white": isMobile,
                        "text-primary2 dark:text-white": !isMobile,
                      })}
                    >
                      {classification}
                    </div>
                    <div
                      className={classNames(
                        "inline-block h-3 mx-2 w-px self-stretch border-t-0 bg-black/20 dark:bg-white/30"
                      )}
                    />
                  </>
                )}
                {days && (
                  <div
                    className={classNames(
                      "inline text-sm font-bold break-all",
                      {
                        "text-white": isMobile,
                        "text-primary2 dark:text-white": !isMobile,
                      }
                    )}
                  >
                    {t("episode.every")} {days}
                  </div>
                )}
                <h2
                  className={classNames("font-bold break-all mt-2 ", {
                    "text-white": isMobile,
                    "text-primary2 dark:text-white": !isMobile,
                  })}
                >
                  {content?.title}
                </h2>
                {content?.contentGenres &&
                  content?.contentGenres.length > 0 && (
                    <div
                      className={classNames(
                        "mt-1.5 break-all text-sm font-semibold",
                        {
                          "text-white": isMobile,
                          "text-primary dark:text-white": !isMobile,
                        }
                      )}
                    >
                      {renderGenres()}
                    </div>
                  )}
                <div
                  className={classNames(
                    "mt-1.5 font-medium text-tiny leading-[130%] break-all",
                    {
                      "text-neutral-gray8/60": isMobile,
                      "text-secondary/60 dark:text-neutral-gray8/60": !isMobile,
                    }
                  )}
                >
                  {content?.author.name}
                </div>
                <div
                  className={classNames(
                    "mt-4 text-sm leading-5 pb-[10px] break-all",
                    {
                      "text-neutral-gray8/60": isMobile,
                      "text-secondary/60 dark:text-neutral-gray8/60": !isMobile,
                    }
                  )}
                >
                  {content?.description}
                </div>

                {/* Episode List */}
                {/* <EpisodeList className={isMobile ? "block" : "hidden"} /> */}
              </div>
            </div>
          </div>
        </div>
        <div
          className={classNames("px-5 xl:px-0", {
            "pt-[20px]": !isMobile,
          })}
        >
          <div className="flex items-center gap-3 relative">
            <button
              type="button"
              aria-label="Like"
              aria-pressed={isLiked}
              className={classNames(
                "w-[52px] h-[52px] flex shrink-0 items-center justify-center rounded-base border border-black/12 bg-white  dark:border-neutral-gray8/16 hover:shadow-2 transition-all duration-200 hover:scale-105 relative z-10",
                {
                  "!bg-[#0C0C0D] !border-[#ebebf529]": isMobile,
                  "dark:bg-primary2": !isMobile,
                }
              )}
              onClick={isLiked ? handleUnlike : handleLike}
            >
              <Heart24Icon
                className={`block flex-none w-6 h-6 transition-all duration-200 ${
                  isLiked
                    ? "fill-[#f44336] text-[#f44336]"
                    : "fill-none text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
                style={{
                  fill: isLiked ? "#f44336" : "none",
                  stroke: isLiked ? "#f44336" : "currentColor",
                  strokeWidth: "2",
                }}
              />
            </button>
            {favoriteToast && (
              <div
                key={favoriteToastKey}
                className={classNames(
                  "favorite-toast absolute left-0 px-[15px] py-[10px] leading-[20px] rounded-[5px] text-[14px] tracking-[-0.1px] font-medium bg-secondary shadow-sm whitespace-nowrap pointer-events-none",
                  {
                    "text-text-safe": favoriteToast === "added",
                    "text-white": favoriteToast === "removed",
                  },
                  {
                    "bottom-[60px] z-20 ": isMobile,
                    "top-full mt-[6px] ": !isMobile,
                  }
                )}
              >
                {favoriteToast === "added"
                  ? t("episode.added-to-favorites")
                  : t("episode.removed-from-favorites")}
              </div>
            )}
            <AppButton
              variant="contained"
              color="primary"
              className="w-full rounded-base relative"
              onClick={handleRedirectEpisode}
            >
              <div>
                {contentWatchedLastByContentId
                  ? t("episode.continue-reading")
                  : t("episode.first-episode")}
              </div>
              <ChevronRight24Icon className="absolute right-[9px] top-1/2 -translate-y-1/2" />
              {/* {comic?.recentlyReadEpisodeId
                ? "Continue Reading"
                : "First Episode"} */}
            </AppButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodeInfo;
