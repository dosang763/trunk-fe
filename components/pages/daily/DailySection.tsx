"use client";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import ItemCard from "@/components/common/ItemCard";
import Skeleton from "@/components/common/Skeleton";
import { EDAYS, SETTING_KEY } from "@/constants/enum";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { Link } from "@/i18n/routing";
import { IContentContent } from "@/services/content/ContentService.type";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch } from "@/stores/hook";
import { useSearchParams } from "next/navigation";
import { useCallback, useLayoutEffect, useState } from "react";
import useSafeModeListener from "@/hooks/useSafeModeListener";

const ITEMS_PER_PAGE = 10;

const DailySection = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const dataFilter = Object.fromEntries(searchParams.entries()) as {
    dayFilter: EDAYS | string;
  };
  const { getReadTime } = UseRecentlyContentRead();

  const [isLoading, setIsLoading] = useState(false);

  // Pagination states
  const [content, setContent] = useState<IContentContent[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Function to refetch daily content data
  const refetchDailyContent = useCallback(() => {
    setIsLoading(true);
    setCurrentPage(1);
    setContent([]);
    setHasMore(true);

    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.ALL,
        page: 1,
        limit: ITEMS_PER_PAGE,
      })
    )
      .unwrap()
      .then((data) => {
        const allContents = data.contents?.reduce((prev, curr) => {
          return [...prev, ...curr.contents];
        }, [] as IContentContent[]);

        // Loại bỏ duplicate dựa trên id
        const uniqueContents = allContents
          ?.filter(
            (content, index, self) =>
              index === self.findIndex((c) => c.id === content.id)
          )
          .sort((a, b) => b.id - a.id);

        setContent(uniqueContents || []);
        setHasMore((uniqueContents?.length || 0) >= ITEMS_PER_PAGE);
      })
      .catch((err) => {
        setContent([]);
        setHasMore(false);
      })
      .finally(() => setIsLoading(false));
  }, [dispatch]);

  // Listen for safe mode changes and refetch data
  useSafeModeListener(refetchDailyContent);

  useLayoutEffect(() => {
    setIsLoading(true);
    setCurrentPage(1);
    setContent([]);
    setHasMore(true);

    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.ALL,
        page: 1,
        limit: ITEMS_PER_PAGE,
      })
    )
      .unwrap()
      .then((data) => {
        const allContents = data.contents?.reduce((prev, curr) => {
          return [...prev, ...curr.contents];
        }, [] as IContentContent[]);

        // Loại bỏ duplicate dựa trên id
        const uniqueContents = allContents
          ?.filter(
            (content, index, self) =>
              index === self.findIndex((c) => c.id === content.id)
          )
          .sort((a, b) => b.id - a.id);

        setContent(uniqueContents || []);
        setHasMore((uniqueContents?.length || 0) >= ITEMS_PER_PAGE);
      })
      .catch((err) => {
        setContent([]);
        setHasMore(false);
      })
      .finally(() => setIsLoading(false));

    return () => {
      dispatch(contentActions.resetcontentClassification());
    };
  }, [dataFilter.dayFilter, dispatch]);

  // Load more function
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) {
      return;
    }

    setIsLoadingMore(true);
    const nextPage = currentPage + 1;

    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.ALL,
        page: nextPage,
        limit: ITEMS_PER_PAGE,
      })
    )
      .unwrap()
      .then((data) => {
        const allContents = data.contents?.reduce((prev, curr) => {
          return [...prev, ...curr.contents];
        }, [] as IContentContent[]);

        // Loại bỏ duplicate dựa trên id
        const uniqueContents = allContents
          ?.filter(
            (content, index, self) =>
              index === self.findIndex((c) => c.id === content.id)
          )
          .sort((a, b) => b.id - a.id);

        if (uniqueContents && uniqueContents.length > 0) {
          setContent((prev) => {
            // Filter out duplicates from previous content
            const prevIds = new Set(prev.map((item) => item.id));
            const newItems = uniqueContents.filter(
              (item) => !prevIds.has(item.id)
            );
            return [...prev, ...newItems];
          });
          setCurrentPage(nextPage);
          setHasMore(uniqueContents.length >= ITEMS_PER_PAGE);
        } else {
          setHasMore(false);
        }
      })
      .catch((err) => {
        setHasMore(false);
      })
      .finally(() => setIsLoadingMore(false));
  }, [dispatch, currentPage, hasMore, isLoadingMore, content.length]);

  // Intersection observer for infinite scroll
  const { ref } = useIntersectionObserver({ loadMore });

  const getStatus = (key: SETTING_KEY, content: IContentContent) => {
    return (
      content?.contentSettings?.findIndex((i) => i.setting?.key === key) > -1
    );
  };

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

  return (
    <>
      <div>
        <div className="container max-w-6xl1 mx-auto px-5 pt-2 sm:pt-0">
          {/* <DayOfWeekFilter
            selectedDay={dataFilter.dayFilter}
            onClick={(dayFilter) => updateQuery({ dayFilter })}
          /> */}
        </div>
      </div>
      <div className="container max-w-6xl1 mx-auto  sm:pt-[30px]">
        {/* <NoticeSection
          title={t("daily.daily-calendar")}
          description={t("daily.daily-calendar-description")}
          className="hidden sm:flex mb-[30px]"
        /> */}
        <Skeleton
          loading={isLoading}
          items={
            <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[8px] sm:mt-[15px]">
              <DisplayEmptyItems
                lengthItem={8}
                className="h-[230px] md:h-[455px]"
              />
            </div>
          }
        >
          <div className="grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[8px] sm:mt-[0px]">
            {content.map((e, i) => (
              <Link
                href={`/episode/${e.id}`}
                passHref
                key={`${e.id}-${i}`}
                className=""
              >
                <ItemCard
                  id={i}
                  title={e.title}
                  imageUrl={e.imagePc}
                  totalEpisode={e.episodeCount}
                  readPageEpisode={getReadTime(e.id)}
                  isNew={isNew(e)}
                  isPopular={getStatus(SETTING_KEY.POPULAR, e)}
                  genres={e.genre}
                  isFifteen={e.isFifteen}
                  isAdult={e.isAdult}
                  isEnd={isEnd(e)}
                  isLike={e.isLiked}
                  author={e.author.name}
                  haveNewEpisode={e.haveNewEpisode}
                  classNameCard="sm:h-[427px]"
                />
              </Link>
            ))}
            {/* Hiển thị skeleton cho item lẻ ở cuối - chỉ khi còn có thể load thêm */}
            {!isLoading &&
              hasMore &&
              content.length > 0 &&
              content.length % 4 !== 0 && (
                <DisplayEmptyItems
                  lengthItem={4 - (content.length % 4)}
                  className="h-[230px] md:h-[455px]"
                />
              )}
          </div>
        </Skeleton>

        {/* Loading more indicator */}
        {!isLoading && isLoadingMore && (
          <div className="grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[30px]">
            <DisplayEmptyItems
              lengthItem={4}
              className="h-[230px] md:h-[455px]"
            />
          </div>
        )}

        {/* Intersection observer trigger element */}
        {!isLoading && hasMore && !isLoadingMore && (
          <div ref={ref} className="h-1 w-full"></div>
        )}
      </div>
    </>
  );
};

export default DailySection;
