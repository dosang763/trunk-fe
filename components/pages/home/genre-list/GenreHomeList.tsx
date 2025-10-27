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

const GenreHomeList = () => {
  const dispatch = useAppDispatch();
  const { contentGenreList } = useContent();
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    dispatch(contentAsyncActions.getContentGenreList()).finally(() =>
      setIsLoading(false)
    );
  }, [dispatch]);

  const isAdultVerified = safeMode === SAFE_MODE_VALUE.INACTIVE;

  // Fetch lại API khi isAuth thay đổi
  useEffect(() => {
    setIsLoading(true);
    dispatch(contentAsyncActions.getContentGenreList()).finally(() =>
      setIsLoading(false)
    );
  }, [dispatch, isAuth, safeMode]);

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
          className="container max-w-7xl mx-auto px-5 mt-[60px]"
        >
          <div className="container max-w-7xl mx-auto mt-[60px]">
            <DisplayCardListWrapper
              title={isAdultVerified ? genre.adultName : genre.name}
            >
              <DisplayCardList
                data={genre?.contents?.map((item) => ({
                  imageUrl: item.imagePc,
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
                customClassNameCard="sm:h-[427px]"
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
