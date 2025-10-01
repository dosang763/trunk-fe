"use client";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import GenreFilter from "@/components/common/GenreFilter";
import ItemCard from "@/components/common/ItemCard";
import NoticeSection from "@/components/common/NoticeSection";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { Link } from "@/i18n/routing";
import { useLayoutEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import DailySection from "../daily/DailySection";
import { IContentContent } from "@/services/content/ContentService.type";

const PopularSection = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { contentClassification } = useAppSelector((state) => state.content);
  const [isLoading, setIsLoading] = useState(false);
  const [genreFilter, setGenreFilter] = useState<number>(-1);
  const { getReadTime } = UseRecentlyContentRead();

  const content = useMemo(
    () => contentClassification?.[0]?.contents || [],
    [contentClassification]
  );

  useLayoutEffect(() => {
    setIsLoading(true);
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.POPULAR,
        genreId: genreFilter === -1 ? undefined : genreFilter,
      })
    ).finally(() => setIsLoading(false));
    return () => {
      dispatch(contentActions.resetcontentClassification());
    };
  }, [dispatch, genreFilter]);

  const isEnd = (content: IContentContent) => {
    return (
      content.contentSettings.findIndex(
        (i) => i.setting?.key === SETTING_KEY.COMPLETED
      ) > -1
    );
  };

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 sm:pt-[30px]">
      <NoticeSection
        title={t("popular.popular-title")}
        description={t("daily.daily-calendar-description")}
        className="hidden sm:flex"
      />
      <GenreFilter
        selected={genreFilter}
        onClick={setGenreFilter}
        className="sm:mt-[30px]"
      />
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[30px]">
            <DisplayEmptyItems
              lengthItem={8}
              className="h-[230px] md:h-[455px]"
            />
          </div>
        }
      >
        <div className="grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[30px]">
          {content.map((e, i) => {
            const isNew = e.contentSettings.findIndex(
              (i) => i.setting?.key === SETTING_KEY.NEW
            );
            return (
              <Link href={`/episode/${e.id}`} passHref key={i} className="">
                <ItemCard
                  id={i}
                  title={e.title}
                  imageUrl={e.imagePc}
                  totalEpisode={e.episodeCount}
                  readPageEpisode={getReadTime(e.id)}
                  isNew={isNew > -1}
                  // topRank={i + 1}
                  isEnd={isEnd(e)}
                  isLike={e.isLiked}
                  author={e.author.name}
                  haveNewEpisode={e.haveNewEpisode}
                  genres={e.genre}
                  isFifteen={e.isFifteen}
                  isAdult={e.isAdult}
                  classNameCard="sm:h-[427px]"
                />
              </Link>
            );
          })}
        </div>
      </Skeleton>
      {/* <DailySection /> */}
    </div>
  );
};

export default PopularSection;
