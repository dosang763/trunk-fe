"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { IContentContent } from "@/services/content/ContentService.type";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useLayoutEffect, useMemo, useState } from "react";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

interface TopBingedSeriesProps {
  className?: string;
}
const TopBingedSeries = ({ className }: TopBingedSeriesProps) => {
  const dispatch = useAppDispatch();
  const { contentClassification } = useAppSelector((state) => state.content);
  const { selectOnlyPcImage } = useSelectImageByMode();

  const [isLoading, setIsLoading] = useState(true);
  const { getReadTime } = UseRecentlyContentRead();
  const [genreFilter, setGenreFilter] = useState<number>(-1);
  const [isMobile] = useWindowResizeMobile(1100);
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);

  useLayoutEffect(() => {
    setIsLoading(true);
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.POPULAR,
        genreId: genreFilter === -1 ? undefined : genreFilter,
      })
    ).finally(() => setIsLoading(false));
    // contentClassification is stored separately by settingKey,
    // so cleanup reset is not needed. Each component manages data independently.
  }, [dispatch, genreFilter, isAuth, safeMode]);

  // // Normalize and flatten to an array of content items
  // const normalizedItems: IContentContent[] = popularContent.flatMap((item) => {
  //   const maybeGroup = item as IDataContent;
  //   if (Array.isArray((maybeGroup as IDataContent).contents)) {
  //     return (maybeGroup as IDataContent).contents || [];
  //   }
  //   return [item as IContentContent];
  // });

  // // Transform the data to match DisplayCardList expected format (limit will be enforced by DisplayCardList)
  // const transformedData = normalizedItems.map((content) => {
  //   const contentId = content.id;
  //   return {
  //     id: contentId,
  //     imageUrl: content.imagePc || "",
  //     title: content.title || "",
  //     totalEpisode: content.episodeCount,
  //     readPageEpisode: getReadTime(contentId),
  //   };
  // });

  const isNew = (content: IContentContent) => {
    return (
      content.contentSettings.findIndex(
        (i) => i.setting?.key === SETTING_KEY.NEW
      ) > -1
    );
  };

  const isEnd = (content: IContentContent) => {
    return (
      content.contentSettings.findIndex(
        (i) => i.setting?.key === SETTING_KEY.COMPLETED
      ) > -1
    );
  };

  const content = useMemo(() => {
    // Generate unique key using settingKey and genreId
    const classificationKey = `popular${
      genreFilter === -1 ? "" : `-${genreFilter}`
    }`;
    const classificationData = contentClassification?.[classificationKey] || [];

    // Find item with key "popular"
    const popularContent = classificationData.find(
      (item) => item.key === "popular"
    );
    const contents = popularContent?.contents || [];
    return contents.map((item) => ({
      id: item.id,
      imageUrl: selectOnlyPcImage(item),
      title: item.title || "",
      totalEpisode: item.episodeCount,
      readPageEpisode: getReadTime(item.id),
      isNew: isNew(item),
      isEnd: isEnd(item),
      isFifteen: item.isFifteen,
      isAdult: item.isAdult,
      isLike: item.isLiked ?? false,
      haveNewEpisode: item.haveNewEpisode,
    }));
  }, [contentClassification, getReadTime, genreFilter]);

  return (
    <DisplayCardListWrapper title="Top Binged Series" className={className}>
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-2 min-lg:grid-cols-5 gap-x-[15px] gap-y-[50px] mt-[15px]">
            <DisplayEmptyItems
              lengthItem={5}
              className="!aspect-[162/227] !md:aspect-[238/333]"
            />
          </div>
        }
      >
        <DisplayCardList
          data={content}
          itemLength={5}
          withTopRank
          className="min-lg:grid-cols-5"
          customClassNameCard={
            !isMobile
              ? "w-[238px] !aspect-[162/227] !md:aspect-[238/333]"
              : "sm:w-full !aspect-[162/227] !md:aspect-[238/333]"
          }
          cssTitle={"!text-[14px] !leading-[18.2px]"}
          cssAuthor={"!text-[12px] !leading-[15.6px]"}
          isTopSeries
          isMobile={isMobile}
        />
      </Skeleton>
    </DisplayCardListWrapper>
  );
};

export default TopBingedSeries;
