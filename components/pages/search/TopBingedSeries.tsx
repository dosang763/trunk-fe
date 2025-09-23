"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { ContentService } from "@/services/content/ContentService";
import { SETTING_KEY } from "@/constants/enum";
import {
  IContentData,
  IDataContent,
  IContentContent,
} from "@/services/content/ContentService.type";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";

interface TopBingedSeriesProps {
  className?: string;
}
const TopBingedSeries = ({ className }: TopBingedSeriesProps) => {
  const dispatch = useAppDispatch();
  const { contentClassification } = useAppSelector((state) => state.content);

  const [isLoading, setIsLoading] = useState(true);
  const { getReadTime } = UseRecentlyContentRead();
  const [genreFilter, setGenreFilter] = useState<number>(-1);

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
  const content = useMemo(() => {
    // Tìm content có key là "popular" thay vì lấy item đầu tiên
    const popularContent = contentClassification?.find(
      (item) => item.key === "popular"
    );
    const contents = popularContent?.contents || [];
    return contents.map((item) => ({
      id: item.id,
      imageUrl: item.imagePc || "",
      title: item.title || "",
      totalEpisode: item.episodeCount,
      readPageEpisode: getReadTime(item.id),
    }));
  }, [contentClassification, getReadTime]);

  return (
    <DisplayCardListWrapper title="Top Binged Series" className={className}>
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-2 min-lg:grid-cols-5 gap-x-[15px] gap-y-[50px] mt-[15px]">
            <DisplayEmptyItems
              lengthItem={5}
              className="h-[230px] sm:h-[455px]"
            />
          </div>
        }
      >
        <DisplayCardList
          data={content}
          itemLength={5}
          withTopRank
          className="min-lg:grid-cols-5"
          // className="h-[230px] sm:h-[455px]"
        />
      </Skeleton>
    </DisplayCardListWrapper>
  );
};

export default TopBingedSeries;
