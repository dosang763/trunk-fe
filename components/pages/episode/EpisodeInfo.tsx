"use client";

import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";

import AppButton from "@/components/base/AppButton";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import Image from "next/image";
import classNames from "classnames";
import { useMemo } from "react";
import { ContentSettingType, PAYMENT_TYPE } from "@/constants/enum";
import { useRouter } from "next/navigation";
import { toastMessageActions } from "@/stores/toastMessage/toastMessageSlice";
import { toastError } from "@/components/base/Toast";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import LogoPlaceholder from "@/components/common/LogoPlaceholder";
import Skeleton from "@/components/common/Skeleton";
import { useTranslations } from "next-intl";

const EpisodeInfo = () => {
  const t = useTranslations("common");
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { contentDetail } = useAppSelector((state) => state.content);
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

  const handleRedirectEpisode = () => {
    const contentId = contentDetail?.content?.id;
    const episodes = contentDetail?.content?.episodes || [];

    const showSubscriptionPopup = () => {
      dispatch(modalSliceActions.addToQueue({ type: "popup/subscription" }));
    };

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
        return firstEpisode.paymentType === PAYMENT_TYPE.FREE
          ? router.push(`/episode-detail/${firstEpisode.id}?id=${contentId}`)
          : showSubscriptionPopup();
      } else {
        return showNoEpisodeToast();
      }
    }

    if (!getNextEpisode) return showNoEpisodeToast();

    switch (getNextEpisode.paymentType) {
      case PAYMENT_TYPE.FREE:
        return router.push(
          `/episode-detail/${getNextEpisode.id}?id=${contentId}`
        );
      case PAYMENT_TYPE.PAID:
        return showSubscriptionPopup();
      default:
        return showNoEpisodeToast();
    }
  };

  return (
    <div className="shrink-0 w-full lg:w-[375px]">
      <div
        className={
          "relative w-full h-full lg:rounded-[15px] lg:border border-black/6"
        }
      >
        <div className="relative w-full h-[339px] overflow-hidden rounded-t-[inherit]">
          <Skeleton
            loading={!content?.imagePc}
            items={<LogoPlaceholder className="h-full" />}
            className="h-full"
          >
            <Image
              src={content?.imagePc || ""}
              alt=""
              className="w-full object-cover"
              priority
              unoptimized
              fill
            />
          </Skeleton>
        </div>
        <div className="py-5 px-5 absolute left-0 -bottom-[40px] w-full bg-episode-detail-top-white lg:bg-none lg:static">
          {classification && (
            <>
              <div className="inline text-sm font-bold text-primary2 dark:text-white">
                {classification}
              </div>
              <div
                className={classNames(
                  "inline-block h-3 mx-2 w-px self-stretch border-t-0 bg-neutral-gray3/25"
                )}
              />
            </>
          )}
          {days && (
            <div className="inline text-sm font-bold text-primary2 dark:text-white">
              Every {days}
            </div>
          )}
          <h2 className="font-bold text-primary2 mt-2 dark:text-white">
            {content?.title}
          </h2>
          <div className="mt-1.5 font-medium text-tiny leading-[130%] text-secondary/60 dark:text-white">
            {content?.author.name}
          </div>
          <div className="mt-4 text-sm leading-5 text-secondary/60 dark:text-white">
            {content?.description}
          </div>
        </div>
      </div>
      <div className="px-5 lg:px-0">
        <AppButton
          variant="contained"
          color="primary"
          className="w-full mt-[50px] rounded-base relative"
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
  );
};

export default EpisodeInfo;
