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
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";

const CompletedSection = () => {
  const dispatch = useAppDispatch();
  const { contentClassification } = useAppSelector((state) => state.content);
  const [isLoading, setIsLoading] = useState(false);
  const [genreFilter, setGenreFilter] = useState<number>(-1);
  const { getReadTime } = UseRecentlyContentRead();

  const content = useMemo(
    () => contentClassification?.[0]?.contents || [],
    [contentClassification]
  );

  useLayoutEffect(() => {
    (async () => {
      setIsLoading(true);
      await dispatch(
        contentAsyncActions.getContentClassification({
          settingKey: SETTING_KEY.COMPLETED,
          genreId: genreFilter === -1 ? undefined : genreFilter,
        })
      ).finally(() => setIsLoading(false));
    })();
    return () => {
      dispatch(contentActions.resetcontentClassification());
    };
  }, [dispatch, genreFilter]);

  useEffect(() => {
    document.title = "Trunk - Completed";
  }, []);

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 sm:pt-[30px]">
      <NoticeSection
        title="Completed"
        description="You’d miss it even for a day, right? The one and only thrill that hits you instantly – Dunk Six!"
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
          <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
            <DisplayEmptyItems
              lengthItem={8}
              className="h-[230px] md:h-[455px]"
            />
          </div>
        }
      >
        <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
          {content.map((e, i) => {
            const isNew = e.contentSettings.findIndex(
              (i) => i.setting?.key === SETTING_KEY.NEW
            );
            const isPopular = e.contentSettings.findIndex(
              (i) => i.setting?.key === SETTING_KEY.POPULAR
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
                  isPopular={isPopular > -1}
                />
              </Link>
            );
          })}
        </div>
      </Skeleton>
    </div>
  );
};

export default CompletedSection;
