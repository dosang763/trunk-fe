"use client";

import ChevronLeft24Icon from "@/public/icons/chevron-left24.svg";

import AppButton from "@/components/base/AppButton";
import Skeleton from "@/components/common/Skeleton";
import { BACKGROUND_COLOR, PAYMENT_TYPE } from "@/constants/enum";
import LogoIcon from "@/public/logos/logo-detail-episode.svg";
import {
  EpisodeInfo,
  IContentDetail,
} from "@/services/content/types/ContentDetail.type";
import { IEpisode } from "@/services/content/types/Episode.type";
import { sortedImageUrl } from "@/utils/utils";
import classNames from "classnames";
import Image from "next/image";
import { useRouter } from "@/i18n/routing";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import useAuth from "@/hooks/useAuth";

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
  const t = useTranslations("common");
  const isBGWhite = episodeDetail?.bgColor === BACKGROUND_COLOR.WHITE;
  const [isMobile] = useWindowResizeMobile(768);
  const dispatch = useAppDispatch();
  const { isAuth, user, isActiveMyPlan, profile } = useAppSelector(
    (state) => state.auth
  );
  const { loginInfo } = useAuth();
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [isShowChaperPaid, setIsShowChaperPaid] = useState<boolean>(false);
  const [isMdDown] = useWindowResizeMobile(1025);

  const listImage = useMemo(() => {
    if (!episodeDetail || episodeDetail?.images?.length === 0) return [];
    return sortedImageUrl(episodeDetail.images.map((i) => i.path));
  }, [episodeDetail]);

  useEffect(() => {
    if (isAuth && pendingUrl) {
      if (isShowChaperPaid && isActiveMyPlan) {
        router.push(pendingUrl);
        setPendingUrl(null);
        setIsShowChaperPaid(false);
      } else if (isShowChaperPaid && profile && !isActiveMyPlan) {
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/compactSubscription",
            propsState: {
              onCloseHandler: () => {
                dispatch(modalSliceActions.shiftFromQueue());
              },
            },
          })
        );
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
      const episodeDetailUrl = `/episode-detail/${episode.id}?id=${contentId}`;

      if (isPaid) {
        setPendingUrl(episodeDetailUrl);
        setIsShowChaperPaid(true);
        if (isUnauthenticated) {
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          return;
        }
        if (!isActiveMyPlan) {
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
    [contentDetail?.content?.id, dispatch, isAuth, isActiveMyPlan, router, user]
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
      <div className="max-w-[720px] mx-auto pb-[161px] lg:pb-[66px]">
        <div
          className="flex flex-col items-center"
          onClick={() => setIsHiddenHeaderFooter((prev) => !prev)}
        >
          {listImage.map((img, index) => (
            <React.Fragment key={index}>
              {img ? (
                <div className="">
                  <Image
                    src={img}
                    alt=""
                    priority
                    unoptimized
                    width={720}
                    height={405}
                    className="w-full h-full"
                  />
                </div>
              ) : null}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-[100px] px-5 sm:px-0">
          {episodeNext && (
            <div className="flex justify-center py-[20px] h-[108px] items-center">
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
                <div className="flex gap-[10px]">
                  <div
                    className={classNames(
                      "rounded-[3px] overflow-hidden relative shrink-0",
                      {
                        "w-[90px] h-[54px]": isMobile,
                        "w-[100px] h-[78px]": !isMobile,
                      }
                    )}
                  >
                    <Skeleton
                      loading={!episodeNext?.thumbnail}
                      className="h-full"
                      items={<div className="h-full bg-skeleton"></div>}
                      time={0}
                    >
                      <Image
                        src={episodeNext?.thumbnail}
                        alt=""
                        priority
                        width={isMobile ? 90 : 100}
                        height={isMobile ? 54 : 78}
                        className="w-full h-full object-cover"
                      />
                    </Skeleton>
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <div
                      className={classNames(
                        "font-bold text-base leading-[22px] text-primary2",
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
                      {episodeNext?.episodeNumber || episodeNext?.episodeString}
                    </div>
                  </div>
                </div>
                <AppButton
                  variant="custom"
                  className={classNames("btn-primary text-[12px] rotate-180", {
                    "text-white": !isBGWhite,
                    "text-primary2": isBGWhite,
                  })}
                  onClick={handleNextPageEpisode}
                >
                  <ChevronLeft24Icon />
                </AppButton>
              </div>
            </div>
          )}
          <div className="flex flex-col justify-center items-center py-[80px]">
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
            <LogoIcon
              className={classNames(
                "w-[100px] h-[51px]",
                isBGWhite ? "text-black " : "text-white "
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodeDetailImages;
