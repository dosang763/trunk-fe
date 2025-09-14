"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { ContentService } from "@/services/content/ContentService";
import { SETTING_KEY } from "@/constants/enum";
import { IContentData, IDataContent } from "@/services/content/ContentService.type";
import { useEffect, useState } from "react";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";

interface TopBingedSeriesProps {
  className?: string;
}
const TopBingedSeries = ({ className }: TopBingedSeriesProps) => {
  const [popularContent, setPopularContent] = useState<IDataContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { getReadTime } = UseRecentlyContentRead();

  useEffect(() => {
    const fetchPopularContent = async () => {
      try {
        setIsLoading(true);
        const response = await ContentService.getContentClassification({
          settingKey: SETTING_KEY.POPULAR,
          limit: 5,
          page: 1,
        });
        
        if (response.status === 200 && response.data.data?.contents) {
          setPopularContent(response.data.data.contents);
        }
      } catch (error) {
        console.error("Failed to fetch popular content:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopularContent();
  }, []);

  // Transform the data to match DisplayCardList expected format
  const transformedData = popularContent.map((item) => {
    const contentId = item.contents[0]?.id || item.id;
    return {
      id: contentId,
      imageUrl: item.contents[0]?.imagePc || "",
      title: item.contents[0]?.title || "",
      totalEpisode: item.episodeCount,
      readPageEpisode: getReadTime(contentId),
    };
  });

  return (
    <DisplayCardListWrapper title="Top Binged Series" className={className}>
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
            <DisplayEmptyItems
              lengthItem={4}
              className="h-[230px] sm:h-[455px]"
            />
          </div>
        }
      >
        <DisplayCardList
          data={transformedData}
          withTopRank
          // className="h-[230px] sm:h-[455px]"
        />
      </Skeleton>
    </DisplayCardListWrapper>
  );
};

export default TopBingedSeries;
