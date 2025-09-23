"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import Skeleton from "@/components/common/Skeleton";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch } from "@/stores/hook";
import { useEffect, useState } from "react";
import GenreHomeListSkeleton from "./GenreHomeListSkeleton";
import useContent from "@/hooks/useContent";
// import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";

const GenreHomeList = () => {
  const dispatch = useAppDispatch();
  const { contentGenreList } = useContent();
  // const { getReadTime } = UseRecentlyContentRead();
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    dispatch(contentAsyncActions.getContentGenreList()).finally(() =>
      setIsLoading(false)
    );
  }, [dispatch]);

  return (
    <Skeleton
      loading={isLoading}
      items={
        <>
          <GenreHomeListSkeleton />
          <GenreHomeListSkeleton />
        </>
      }
    >
      {contentGenreList.map((genre) => (
        <div
          key={genre.id}
          className="container max-w-7xl mx-auto px-5 mt-[60px]"
        >
          <div className="container max-w-7xl mx-auto mt-[60px]">
            <DisplayCardListWrapper title={genre.name}>
              <DisplayCardList
                data={genre.displays.map((i) => ({
                  imageUrl: i.content.imagePc,
                  title: i.content.title,
                  id: i.content.id,
                  totalEpisode: i.countEpisode,
                  readPageEpisode: i.countUserContent,
                  // isFifteen: i.content.isFifteen,
                  // isAdult: i.content.isAdult,
                  // isEnd: i.content.isEnd,
                  // isNew: i.content.isNew,
                }))}
              />
            </DisplayCardListWrapper>
          </div>
        </div>
      ))}
    </Skeleton>
  );
  1;
};

export default GenreHomeList;
