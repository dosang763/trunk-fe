"use client";

import SortVerticalIcon from "@/public/icons/sort-vertical18.svg";

import { useAppDispatch, useAppSelector } from "@/stores/hook";
import BossterPassSection from "./BossterPass";
import EpisodeItem from "./EpisodeItem";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useMemo, useState } from "react";
import { PAYMENT_TYPE } from "@/constants/enum";
import classNames from "classnames";
import { EpisodeInfo } from "@/services/content/types/ContentDetail.type";
import { useRouter } from "next/navigation";
import { capitalizeFirstLetter } from "@/utils";

const EpisodeList = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { contentDetail } = useAppSelector((state) => state.content);
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const contentWatchedViewByContentId = contentDetail?.content.id
    ? contentWatchedView[contentDetail?.content.id]
    : null;
  const [direction, setDirection] = useState<"ASC" | "DESC">("ASC");
  const list = useMemo(
    () => contentDetail?.content.episodes || [],
    [contentDetail?.content.episodes]
  );
  const indexFirstEpisodeHasPaid = list.findIndex(
    (i) => i.paymentType === PAYMENT_TYPE.PAID
  );
  const episodeLength = contentDetail?.content?.episodes?.length || 0;

  const handleDirection = () => {
    setDirection(direction === "ASC" ? "DESC" : "ASC");
  };
  const handleClickViewEpisode = (episode: EpisodeInfo) => {
    if (episode.paymentType === PAYMENT_TYPE.PAID) {
      return dispatch(
        modalSliceActions.addToQueue({
          type: "popup/subscription",
        })
      );
    }
    if (contentDetail?.content?.id && episode?.id) {
      //Redirect to episode detail
      router.push(
        `/episode-detail/${episode.id}?id=${contentDetail?.content.id}`
      );
    }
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
        <div className="text-lg font-bold">{episodeLength} episodes</div>
        <div
          className="flex items-center gap-2 cursor-pointer py-[7px]"
          onClick={handleDirection}
        >
          <SortVerticalIcon
            className={classNames({
              "-scale-y-[1]": direction === "DESC",
            })}
          />
          <div className="text-btn-sm font-medium text-primary2 select-none">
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
          <>
            {indexFirstEpisodeHasPaid === index && <BossterPassSection />}
            <EpisodeItem
              key={episode.id}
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
              locked={episode.paymentType === PAYMENT_TYPE.PAID}
              onClick={() => handleClickViewEpisode(episode)}
            />
          </>
        ))}
      </div>
      {/* {isRefeshEpisodes ? (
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
                                        ${
                                          index === 0
                                            ? "border"
                                            : "border-b border-x"
                                        }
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
                        <div className="text-[12px] font-black text-[rgba(238,49,47,1)]">
                          Up
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-center items-center min-w-[70px] lg:min-w-[120px] text-black/90 dark:text-white/90">
                    {textShowHandle(episode)}
                  </div>
                </div>
              ))}
            </div>
          )} */}

      {/* {isFetchingEpisodes && (
            <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
              <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
            </div>
          )} */}
    </div>
  );
};

export default EpisodeList;
