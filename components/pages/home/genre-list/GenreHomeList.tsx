"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import useContent from "@/hooks/useContent";
import { SAFE_MODE_VALUE } from "@/stores/auth/authSlice";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useEffect, useState } from "react";
import GenreHomeListSkeleton from "./GenreHomeListSkeleton";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const GenreHomeList = () => {
  const dispatch = useAppDispatch();
  const { contentGenreList } = useContent();
  const { selectOnlyPcImage } = useSelectImageByMode();
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    dispatch(contentAsyncActions.getContentGenreList(isAdultVerified)).finally(
      () => setIsLoading(false)
    );
  }, [dispatch, isAuth, safeMode]);

  const isAdultVerified = safeMode === SAFE_MODE_VALUE.INACTIVE;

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
      {contentGenreList?.map((genre) => (
        <div
          key={genre.id}
          className="container max-w-7xl mx-auto px-5 mt-[20px] md:mt-[30px]"
        >
          <div className="container max-w-7xl mx-auto">
            <DisplayCardListWrapper title={genre.name}>
              <DisplayCardList
                data={genre?.contents?.map((item) => ({
                  imageUrl: selectOnlyPcImage(item),
                  title: item.title,
                  id: item.id,
                  totalEpisode: item.countEpisode,
                  readPageEpisode: item.countUserContent,
                  isNew:
                    (Array.isArray(item?.contentSettings) &&
                      item.contentSettings.findIndex(
                        (i) => i?.setting?.key === SETTING_KEY.NEW
                      ) > -1) ||
                    false,
                  isEnd:
                    (Array.isArray(item?.contentSettings) &&
                      item.contentSettings.findIndex(
                        (i) => i?.setting?.key === SETTING_KEY.COMPLETED
                      ) > -1) ||
                    false,
                  isFifteen: item.isFifteen,
                  isAdult: item.isAdult,
                  isLike: item.isLiked,
                  haveNewEpisode: item.haveNewEpisode,
                }))}
                customClassNameCard="aspect-[162/227] md:aspect-[300/420]"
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
