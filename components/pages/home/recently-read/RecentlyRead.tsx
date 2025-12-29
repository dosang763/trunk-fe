"use client";

import ComicsListHome from "@/components/pages/home/recently-read/ComicsListHome";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { IDataRecentlyItem } from "./DisplayItem";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";
import { useCallback, useMemo, useState } from "react";
import { useLayoutEffect } from "react";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { SORT_BY, SORT_DIRECTION } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
const RecentlyRead = () => {
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const { selectOnlyMobileImage } = useSelectImageByMode();

  const [isUnderSm] = useWindowResizeMobile(640);
  const t = useTranslations("common");
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { contentRecentlyReads, sortBy } = useAppSelector(
    (state) => state.content
  );
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  // const list: IDataRecentlyItem[] = Object.values(contentWatchedView)
  //   .filter((item) => item !== null)
  //   .filter((item) => {
  //     // Filter by current language
  //     const itemLanguage = item?.lastReadEpisode?.language || locale;
  //     return itemLanguage === locale;
  //   })
  //   .filter((item) => {
  //     const itemIsAdult =
  //       item?.lastReadEpisode?.contentInfo?.isAdult ??
  //       item?.lastReadEpisode?.isAdult;

  //     if (isAdultVerified === "active") {
  //       return itemIsAdult === false;
  //     } else if (isAdultVerified === "inactive") {
  //       return true;
  //     }
  //   })
  //   .sort((a, b) => {
  //     const timeA = new Date(
  //       a?.lastReadTime || a?.lastUpdateTime || 0
  //     ).getTime();
  //     const timeB = new Date(
  //       b?.lastReadTime || b?.lastUpdateTime || 0
  //     ).getTime();
  //     return timeB - timeA;
  //   })
  //   .map((i) => {
  //     return {
  //       ...i.contentInfo,
  //       imageUrl: i.contentInfo?.imagePc,
  //       watchedEpisodes: i.idsEpisodeRead?.length || 0,
  //       totalEpisodes: i.lastReadEpisode?.totalEpisodeCount,
  //     };
  //   });

  const fetchContent = useCallback(async () => {
    setIsLoading(true);
    const [sort, sortOrder] = sortBy.split("-");
    dispatch(
      contentAsyncActions.getRecentlyReads({
        sortBy: sort as SORT_BY,
        sortOrder: sortOrder as SORT_DIRECTION,
      })
    ).finally(() => setIsLoading(false));
  }, [dispatch, setIsLoading, sortBy]);

  useLayoutEffect(() => {
    fetchContent();
  }, [fetchContent, isAuth, safeMode]);

  const list = useMemo(
    () =>
      contentRecentlyReads.map((item) => ({
        ...item.content,
        imageUrl: selectOnlyMobileImage(item.content),
        watchedEpisodes: item.content.countUserContent,
        totalEpisodes: item.content.countEpisode,
      })),
    [contentRecentlyReads]
  );

  return (
    <>
      {list.length > 0 && (
        <div className="container max-w-7xl mx-auto px-5 pt-[30px]">
          <ComicsListHome
            list={list}
            title={t("home.recent_read")}
            iconUrl=""
            itemLength={isUnderSm ? 2 : 7}
            // onHandleClick={() => router.push("/my-library")}
          />
        </div>
      )}
    </>
  );
};

export default RecentlyRead;
