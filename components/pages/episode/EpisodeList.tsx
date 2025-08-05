"use client";

import SortVerticalIcon from "@/public/icons/sort-vertical18.svg";

import { useAppSelector } from "@/stores/hook";
import BossterPassSection from "./BossterPass";
import EpisodeItem from "./EpisodeItem";
import { useMemo, useState } from "react";
import { PAYMENT_TYPE } from "@/constants/enum";
import classNames from "classnames";
import { EpisodeInfo } from "@/services/content/types/ContentDetail.type";
import { capitalizeFirstLetter } from "@/utils";
import useContent from "@/hooks/useContent";
import React from "react";
import useAuth from "@/hooks/useAuth";

const EpisodeList = () => {
  const { isHasSubscription } = useAuth();
  const { goViewEpisode } = useContent();
  const { contentDetail, episodes: list } = useContent();
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const contentWatchedViewByContentId = contentDetail?.content.id
    ? contentWatchedView[contentDetail?.content.id]
    : null;
  const [direction, setDirection] = useState<"ASC" | "DESC">("ASC");
  const indexFirstEpisodeHasPaid = useMemo(() => {
    if (isHasSubscription) return -1;
    return list.findIndex((i) => i.paymentType === PAYMENT_TYPE.PAID);
  }, [isHasSubscription, list]);
  const episodeLength = contentDetail?.content?.episodes?.length || 0;
  const handleDirection = () => {
    setDirection(direction === "ASC" ? "DESC" : "ASC");
  };
  const getPaidType = (episode: EpisodeInfo, fallback: string = "FREE") => {
    if (
      contentWatchedViewByContentId &&
      contentWatchedViewByContentId.lastReadEpisode?.episodeId === episode.id
    ) {
      return "Recently Read";
    }
    if (
      contentDetail?.content.id &&
      contentWatchedViewByContentId?.idsEpisodeRead?.includes(episode.id)
    ) {
      return "Read";
    } else {
      return fallback;
    }
  };
  return (
    <div className="h-full w-full pt-[16px] lg:pt-0">
      <div className="flex justify-between px-5 lg:px-0 py-3.5 border-t-2 border-primary2">
        <div className="text-lg font-bold dark:text-white">
          {episodeLength} episodes
        </div>
        <div
          className="flex items-center gap-2 cursor-pointer py-[7px]"
          onClick={handleDirection}
        >
          <SortVerticalIcon
            className={classNames("dark:text-white", {
              "-scale-y-[1]": direction === "DESC",
            })}
          />
          <div className="text-btn-sm font-medium text-primary2 select-none dark:text-white">
            Sort Order
          </div>
        </div>
      </div>

      <div
        className={classNames("flex flex-col", {
          "flex-col-reverse": direction === "DESC",
        })}
      >
        {list.map((episode, index) => (
          <React.Fragment key={episode.id}>
            {indexFirstEpisodeHasPaid === index && <BossterPassSection />}
            <EpisodeItem
              id={episode.id}
              imageUrl={episode.thumbnail}
              episodeNumber={`${
                episode.episodeNumber ?? episode.episodeString
              }`}
              title={episode.title}
              paidType={getPaidType(
                episode,
                capitalizeFirstLetter(episode.paymentType)
              )}
              locked={
                episode.paymentType === PAYMENT_TYPE.PAID && !isHasSubscription
              }
              onClick={() => goViewEpisode(episode)}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default EpisodeList;
