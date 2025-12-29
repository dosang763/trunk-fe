"use client";

import ChevronLeft24Icon from "@/public/icons/chevron-left24.svg";

import AppButton from "@/components/base/AppButton";
import Skeleton from "@/components/common/Skeleton";
import { BACKGROUND_COLOR, PAYMENT_TYPE } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useRouter } from "@/i18n/routing";
import LogoIcon from "@/public/logos/logo-detail-episode2.svg";
import LogoIconDark from "@/public/logos/logo-detail-episode2-dark.svg";
import {
  EpisodeInfo,
  IContentDetail,
} from "@/services/content/types/ContentDetail.type";
import { IEpisode } from "@/services/content/types/Episode.type";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { sortedImageUrl } from "@/utils/utils";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toSlug, getEpisodeDisplayNo } from "@/utils";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

interface EpisodeDetailImagesProps {
  contentDetail?: IContentDetail;
  episodeDetail?: IEpisode;
  setIsHiddenHeaderFooter: React.Dispatch<React.SetStateAction<boolean>>;
}

const EpisodeDetailImages = ({
  contentDetail,
  episodeDetail,
  setIsHiddenHeaderFooter,
}: EpisodeDetailImagesProps) => {
  const router = useRouter();
  const { selectThumbnailImage } = useSelectImageByMode();
  const t = useTranslations("common");
  const isBGWhite = episodeDetail?.bgColor === BACKGROUND_COLOR.WHITE;
  const [isMobile] = useWindowResizeMobile(768);
  const dispatch = useAppDispatch();
  const { isActiveMyPlan, activeVip, isAuth, user, profile, loginInfo } =
    useAuth();
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [isShowChaperPaid, setIsShowChaperPaid] = useState<boolean>(false);
  const [isMdDown] = useWindowResizeMobile(1025);

  const listImage = useMemo(() => {
    if (!episodeDetail || episodeDetail?.images?.length === 0) return [];
    return sortedImageUrl(episodeDetail.images.map((i) => i.path));
  }, [episodeDetail]);

  // Progressive image rendering: render 5 first, then reveal next batch when current batch finishes
  const BATCH_SIZE = 5;
  const [visibleCount, setVisibleCount] = useState<number>(BATCH_SIZE);
  const [batchStart, setBatchStart] = useState<number>(0);
  const [loadedInBatch, setLoadedInBatch] = useState<number>(0);
  const [isFirstBatchLoaded, setIsFirstBatchLoaded] = useState<boolean>(false);
  const totalImages = listImage.length;

  const currentBatchCount = useMemo(() => {
    return Math.min(BATCH_SIZE, Math.max(0, totalImages - batchStart));
  }, [batchStart, totalImages]);

  useEffect(() => {
    // Reset when list changes
    setVisibleCount(Math.min(BATCH_SIZE, totalImages));
    setBatchStart(0);
    setLoadedInBatch(0);
    setIsFirstBatchLoaded(false);
  }, [totalImages]);

  useEffect(() => {
    if (loadedInBatch >= currentBatchCount) {
      // Mark first batch as loaded when it finishes
      if (batchStart === 0) {
        setIsFirstBatchLoaded(true);
      }
      // Reveal next batch if there are more images
      if (visibleCount < totalImages) {
        setBatchStart(visibleCount);
        setVisibleCount(Math.min(visibleCount + BATCH_SIZE, totalImages));
        setLoadedInBatch(0);
      }
    }
  }, [loadedInBatch, currentBatchCount, visibleCount, totalImages, batchStart]);

  const handleImageLoaded = useCallback(() => {
    setLoadedInBatch((prev) => Math.min(prev + 1, currentBatchCount));
  }, [currentBatchCount]);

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

  const episodeNext = useMemo(() => {
    const currentIndex =
      contentDetail?.content?.episodes?.findIndex(
        (i) => i.id === episodeDetail?.id
      ) ?? -1;

    if (currentIndex > -1) {
      return contentDetail?.content?.episodes?.[currentIndex + 1];
    } else {
      return null;
    }
  }, [contentDetail, episodeDetail]);

  const handleNextPageEpisode = () => {
    if (!episodeNext?.id) return;
    goViewEpisode(episodeNext);
  };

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

  const goViewEpisode = useCallback(
    (episode: EpisodeInfo) => {
      const isPaid = episode.paymentType === PAYMENT_TYPE.PAID;
      const isUnauthenticated = !isAuth && !user;
      const contentId = contentDetail?.content?.id;
      const episodeDetailUrl = `/${contentId}/${toSlug(
        contentDetail?.content?.title || ""
      )}/episodes/${getEpisodeDisplayNo(episode)}`;

      if (isPaid) {
        setPendingUrl(episodeDetailUrl);
        setIsShowChaperPaid(true);
        if (isUnauthenticated) {
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          return;
        }
        if (activeVip) {
          router.push(episodeDetailUrl);
          return;
        } else if (!isActiveMyPlan && !activeVip) {
          handleOpenSubscriptionModal();
          return;
        } else {
          router.push(episodeDetailUrl);
        }
        return;
      }

      if (episode.noneUserViewing === false && !isAuth) {
        setPendingUrl(episodeDetailUrl);
        if (loginInfo?.email && !isAuth) {
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
        } else {
          dispatch(modalSliceActions.addToQueue({ type: "popup/sign-up" }));
        }
      } else {
        if (contentId && episode.id) {
          router.push(episodeDetailUrl);
        }
      }
    },
    [
      contentDetail?.content?.id,
      dispatch,
      isAuth,
      isActiveMyPlan,
      activeVip,
      router,
      user,
    ]
  );

  return (
    <div
      className={classNames("container max-w-6xl1 min-h-[100vh] h-full", {
        "bg-white": isBGWhite,
        "bg-black": !isBGWhite,
        "px-0": isMobile,
        "px-5 mx-auto": !isMobile,
      })}
    >
      <div className="max-w-[720px] mx-auto pb-[44px] lg:pb-[66px]">
        <div
          className="flex flex-col items-center"
          onClick={() => setIsHiddenHeaderFooter((prev) => !prev)}
        >
          {listImage.slice(0, visibleCount).map((img, index) => (
            <React.Fragment key={index}>
              {img ? (
                <div className="">
                  <Image
                    src={img}
                    alt=""
                    priority={index === 0}
                    unoptimized
                    width={720}
                    height={405}
                    className="w-full h-full"
                    onLoad={handleImageLoaded}
                    onError={handleImageLoaded}
                  />
                </div>
              ) : null}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-[60px] lg:mt-[100px] px-5 sm:px-0">
          {listImage.length > 0 && isFirstBatchLoaded && (
            <>
              {episodeNext && (
                <div
                  className={classNames(
                    "flex justify-between items-center w-full p-4 border rounded-[5px] cursor-pointer",
                    {
                      "bg-neutral-gray8/16": !isBGWhite,
                      "border-neutral-gray8/16": !isBGWhite,
                      "border-secondary/18": isBGWhite,
                    }
                  )}
                  onClick={handleNextPageEpisode}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleNextPageEpisode();
                    }
                  }}
                >
                  <div className="flex gap-[10px] min-w-0 flex-1">
                    <div
                      className={classNames(
                        "rounded-[3px] overflow-hidden relative shrink-0",
                        {
                          "w-[90px] h-[54px]": isMobile,
                          "w-[130px] h-[78px]": !isMobile,
                        }
                      )}
                    >
                      <Skeleton
                        loading={
                          !episodeNext?.thumbnail &&
                          !episodeNext?.thumbnailNonAdult
                        }
                        className="h-full"
                        items={<div className="h-full bg-skeleton"></div>}
                        time={0}
                      >
                        <Image
                          src={selectThumbnailImage(
                            episodeNext,
                            contentDetail?.content?.isAdult || false
                          )}
                          alt=""
                          priority
                          width={isMobile ? 90 : 130}
                          height={isMobile ? 54 : 78}
                          className="w-full h-full object-cover"
                        />
                      </Skeleton>
                    </div>
                    <div className="flex flex-col justify-center gap-1 min-w-0 flex-1 overflow-hidden">
                      <div
                        className={classNames(
                          "font-bold text-base leading-[22px] text-primary2 truncate",
                          {
                            "text-white": !isBGWhite,
                            "text-black": isBGWhite,
                          }
                        )}
                      >
                        {episodeNext?.title}
                      </div>
                      <div
                        className={classNames("text-sm leading-5 font-medium", {
                          "text-neutral-gray8/60": !isBGWhite,
                          "text-primary2/60": isBGWhite,
                        })}
                      >
                        {t("episode.episode")}{" "}
                        {episodeNext?.episodeNumber ||
                          episodeNext?.episodeString}
                      </div>
                    </div>
                  </div>
                  <AppButton
                    variant="custom"
                    className={classNames(
                      "btn-primary text-[12px] rotate-180",
                      {
                        "text-white": !isBGWhite,
                        "text-primary2": isBGWhite,
                      }
                    )}
                    onClick={handleNextPageEpisode}
                  >
                    <ChevronLeft24Icon />
                  </AppButton>
                </div>
              )}
              <div className="flex flex-col justify-center items-center py-[60px] lg:py-[80px]">
                <div
                  className={classNames("text-lg font-bold text-center", {
                    "text-black": isBGWhite,
                    "text-white": !isBGWhite,
                  })}
                >
                  {t("episode.webtoon-protected-by-copyright-law")}
                </div>
                <div
                  className={classNames(
                    `text-sm leading-5 font-medium mb-[30px] mt-2.5 text-center`,
                    {
                      "text-secondary/60": isBGWhite,
                      "text-neutral-gray8/60": !isBGWhite,
                    }
                  )}
                >
                  {t("episode.note-1")}
                </div>
                {isBGWhite ? (
                  <LogoIcon
                    className={classNames({
                      "w-[109px] h-[38px]": isMobile,
                      "w-[144px] h-[50px]": !isMobile,
                    })}
                  />
                ) : (
                  <LogoIconDark
                    className={classNames({
                      "w-[109px] h-[38px]": isMobile,
                      "w-[144px] h-[50px]": !isMobile,
                    })}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EpisodeDetailImages;
