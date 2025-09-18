"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { ContentService } from "@/services/content/ContentService";
import { SETTING_KEY } from "@/constants/enum";
import { IContentData, IDataContent, IContentContent } from "@/services/content/ContentService.type";
import { useEffect, useState } from "react";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import axios from "axios";
import { baseURL } from "@/constants/env";

interface TopBingedSeriesProps {
  className?: string;
}
const TopBingedSeries = ({ className }: TopBingedSeriesProps) => {
  // Keep a flexible shape to handle both grouped-and-flat responses
  const [popularContent, setPopularContent] = useState<(IDataContent | IContentContent)[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { getReadTime } = UseRecentlyContentRead();

  useEffect(() => {
    const fetchPopularContent = async () => {
      try {
        setIsLoading(true);
        // Fetch without shared axios instance to avoid auth header
        const response = await axios.get(`${baseURL}/content/content-classification`, {
          params: {
            settingKey: SETTING_KEY.POPULAR,
            limit: 5,
            page: 1,
          },
          headers: { "Content-Type": "application/json" },
          withCredentials: false,
        });
        if (response.status === 200 && response.data.data?.contents) {
          const raw = response.data.data.contents as unknown[];
          setPopularContent(raw as (IDataContent | IContentContent)[]);
        }
      } catch (error) {
        console.error("Failed to fetch popular content:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopularContent();
  }, []);

  // Normalize and flatten to an array of content items
  const normalizedItems: IContentContent[] = popularContent.flatMap((item) => {
    const maybeGroup = item as IDataContent;
    if (Array.isArray((maybeGroup as IDataContent).contents)) {
      return (maybeGroup as IDataContent).contents || [];
    }
    return [item as IContentContent];
  });

  // Transform the data to match DisplayCardList expected format (limit will be enforced by DisplayCardList)
  const transformedData = normalizedItems.map((content) => {
    const contentId = content.id;
    return {
      id: contentId,
      imageUrl: content.imagePc || "",
      title: content.title || "",
      totalEpisode: content.episodeCount,
      readPageEpisode: getReadTime(contentId),
    };
  });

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
          data={transformedData}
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
