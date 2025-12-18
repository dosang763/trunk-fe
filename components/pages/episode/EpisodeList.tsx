"use client";

import SortVerticalIcon from "@/public/icons/sort-vertical18.svg";
import { useAppSelector } from "@/stores/hook";
import EpisodeItem from "./EpisodeItem";
import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import { PAYMENT_TYPE } from "@/constants/enum";
import classNames from "classnames";
import { capitalizeFirstLetter } from "@/utils";
import useContent from "@/hooks/useContent";
import React from "react";
import useAuth from "@/hooks/useAuth";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

interface EpisodeListProps {
  className?: string;
}

const EpisodeList = ({ className }: EpisodeListProps) => {
  const t = useTranslations("common");
  const { isActiveMyPlan, isAuth } = useAuth();
  const { goViewEpisode } = useContent();
  const [isMobile] = useWindowResizeMobile(1280);
  const { contentDetail, episodes: list } = useContent();
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const contentWatchedViewByContentId = contentDetail?.content.id
    ? contentWatchedView[contentDetail?.content.id]
    : null;
  const [direction, setDirection] = useState<"ASC" | "DESC">("ASC");
  const episodeListRef = useRef<HTMLDivElement>(null);
  const hasAutoScrolledRef = useRef(false);
  const { selectThumbnailImage } = useSelectImageByMode();

  const indexFirstEpisodeHasPaid = useMemo(() => {
    if (isActiveMyPlan) return -1;
    return list.findIndex((i) => i.paymentType === PAYMENT_TYPE.PAID);
  }, [isActiveMyPlan, list]);

  const episodeLength = contentDetail?.content?.episodes?.length || 0;

  // Auto-scroll to recently read episode only on initial mount
  useEffect(() => {
    if (
      episodeListRef.current &&
      !hasAutoScrolledRef.current &&
      list.length > 0
    ) {
      const episodeItems = episodeListRef.current.querySelectorAll(
        "[data-episode-item]"
      );

      // Find the recently read episode using existing logic
      const recentlyReadIndex = list.findIndex((episode) =>
        isRecentlyReadEpisode(episode.id)
      );

      if (recentlyReadIndex !== -1) {
        const targetEpisode = episodeItems[recentlyReadIndex] as HTMLElement;

        if (targetEpisode) {
          setTimeout(() => {
            targetEpisode.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            hasAutoScrolledRef.current = true;
          }, 100);
        }
      } else {
        hasAutoScrolledRef.current = true;
      }
    }
  }, [list, contentWatchedViewByContentId]);

  useEffect(() => {
    hasAutoScrolledRef.current = false;
  }, [contentDetail?.content?.id]);

  const handleDirection = () => {
    setDirection(direction === "ASC" ? "DESC" : "ASC");
  };

  const isRecentlyReadEpisode = (id: number) => {
    if (
      contentDetail?.recentlyContents &&
      contentDetail.recentlyContents.length > 0
    ) {
      const firstUserContent = contentDetail.recentlyContents[0];
      return firstUserContent?.episode?.id === id;
    }

    // Fallback to contentWatchedView if recentlyContents is null
    if (contentWatchedViewByContentId?.lastReadEpisode) {
      return contentWatchedViewByContentId.lastReadEpisode.episodeId === id;
    }

    return false;
  };

  const isReadEpisode = (id: number) => {
    if (
      contentDetail?.recentlyContents &&
      contentDetail.recentlyContents.length > 0
    ) {
      const readedContents = contentDetail.recentlyContents;
      return readedContents.some(
        (readedContent, index) => index > 0 && readedContent?.episode?.id === id
      );
    }

    // Fallback to contentWatchedView if recentlyContents is null
    if (contentWatchedViewByContentId?.idsEpisodeRead) {
      const isInReadList =
        contentWatchedViewByContentId.idsEpisodeRead.includes(id);
      const isLastRead =
        contentWatchedViewByContentId.lastReadEpisode?.episodeId === id;
      // Only return true if it's in the read list but NOT the last read episode
      return isInReadList && !isLastRead;
    }

    return false;
  };

  const getPaidType = useCallback(
    (id: number, fallback: string = "FREE") => {
      const episode = list.find((ep) => ep.id === id);
      if (isRecentlyReadEpisode(id)) {
        return t("episode.recently-read");
      }
      if (isReadEpisode(id)) {
        return t("episode.read");
      }

      if (
        episode &&
        episode.paymentType === PAYMENT_TYPE.FREE &&
        episode.noneUserViewing === false
      ) {
        if (isAuth) {
          return t("episode.free");
        } else {
          return t("episode.free-after-log-in");
        }
      }

      if (
        episode &&
        episode.paymentType === PAYMENT_TYPE.PAID &&
        !isActiveMyPlan
      ) {
        return t("episode.vip");
      }

      if (
        episode &&
        episode.paymentType === PAYMENT_TYPE.PAID &&
        isActiveMyPlan
      ) {
        return t("episode.vip");
      }

      return fallback;
    },
    [isAuth, list, t, isRecentlyReadEpisode, isReadEpisode, isActiveMyPlan]
  );

  console.log(contentDetail?.content?.isAdult);
  return (
    <div className={classNames("h-full w-full xl:pt-0 ", className)}>
      <div className="flex justify-between px-5 xl:px-0 py-[12px] lg:py-[18px] border-t-[1px] border-[#38383A] lg:border-t-[1.5px] lg:border-white">
        <div
          className={classNames(
            "font-bold dark:text-white",
            isMobile ? "text-sm" : "text-lg"
          )}
        >
          {episodeLength} {t("episode.episodes")}
        </div>
        <div
          className="flex items-center gap-2 cursor-pointer "
          onClick={handleDirection}
        >
          <SortVerticalIcon
            className={classNames("dark:text-white", {
              "-scale-y-[1]": direction === "DESC",
            })}
          />
          <div className="text-btn-sm font-medium text-primary2 select-none dark:text-white">
            {t("episode.sort")}
          </div>
        </div>
      </div>

      <div
        ref={episodeListRef}
        className={classNames(
          "flex flex-col  border-secondary/14 dark:border-neutral-gray8/16 last:border-b",
          {
            "flex-col-reverse": direction === "DESC",
          }
        )}
      >
        {list.map((episode, index) => (
          <React.Fragment key={episode.id}>
            {/* {indexFirstEpisodeHasPaid === index && <BossterPassSection />} */}
            <div data-episode-item>
              <EpisodeItem
                id={episode.id}
                imageUrl={selectThumbnailImage(
                  episode,
                  contentDetail?.content?.isAdult || false
                )}
                episodeNumber={`${
                  !episode?.enableEpisodeString
                    ? Number(episode?.episodeNumber)
                    : episode?.episodeString
                }`}
                title={episode.title}
                paidType={getPaidType(
                  episode.id,
                  capitalizeFirstLetter(episode.paymentType)
                )}
                locked={
                  episode.paymentType === PAYMENT_TYPE.PAID && !isActiveMyPlan
                }
                isRead={
                  isRecentlyReadEpisode(episode.id) || isReadEpisode(episode.id)
                }
                onClick={() => goViewEpisode(episode)}
                isUp={episode.isNewEpisode}
              />
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default EpisodeList;
