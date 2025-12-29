"use client";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import ItemCard from "@/components/common/ItemCard";
import NoticeSection from "@/components/common/NoticeSection";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { Link } from "@/i18n/routing";
import { IContentContent } from "@/services/content/ContentService.type";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useCallback, useLayoutEffect, useState } from "react";
import classNames from "classnames";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { toSlug } from "@/utils";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";
const ITEMS_PER_PAGE = 10;

const ForYouSection = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [genreFilter, setGenreFilter] = useState<number>(-1);
  const { selectOnlyPcImage } = useSelectImageByMode();
  const { getReadTime } = UseRecentlyContentRead();
  const [isMobile] = useWindowResizeMobile(640);
  // Pagination states
  const [content, setContent] = useState<IContentContent[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Function to refetch for you content data
  const refetchForYouContent = useCallback(() => {
    setIsLoading(true);
    setCurrentPage(1);
    setContent([]);
    setHasMore(true);

    dispatch(
      contentAsyncActions.getComicForYou({
        page: 1,
        limit: ITEMS_PER_PAGE,
      })
    )
      .unwrap()
      .then((data) => {
        const newContent = data.contents || [];
        setContent(newContent as unknown as IContentContent[]);
        setHasMore(data.page < data.totalPages);
      })
      .catch((err) => {
        setContent([]);
        setHasMore(false);
      })
      .finally(() => setIsLoading(false));
  }, [dispatch]);

  useLayoutEffect(() => {
    setIsLoading(true);
    setCurrentPage(1);
    setContent([]);
    setHasMore(true);

    dispatch(
      contentAsyncActions.getComicForYou({
        page: 1,
        limit: ITEMS_PER_PAGE,
      })
    )
      .unwrap()
      .then((data) => {
        const newContent = data.contents || [];
        setContent(newContent as unknown as IContentContent[]);
        setHasMore(data.page < data.totalPages);
      })
      .catch((err) => {
        setContent([]);
        setHasMore(false);
      })
      .finally(() => setIsLoading(false));

    // contentClassification is stored separately by settingKey,
    // so cleanup reset is not needed
  }, [dispatch, genreFilter, isAuth, safeMode]);

  // Load more function
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) {
      return;
    }

    setIsLoadingMore(true);

    dispatch(
      contentAsyncActions.getComicForYou({
        page: currentPage + 1,
        limit: ITEMS_PER_PAGE,
      })
    )
      .unwrap()
      .then((data) => {
        const newContent = data.contents || [];

        if (newContent.length > 0) {
          setContent((prev) => [...prev, ...newContent]);
          setCurrentPage((prev) => prev + 1);
          setHasMore(data.page < data.totalPages);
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
        title={t("for-you.for-you-title")}
        description={t("for-you.for-you-description")}
        className="hidden sm:flex"
      />
      {/* <GenreFilter
        selected={genreFilter}
        onClick={setGenreFilter}
        className="sm:mt-[30px]"
      /> */}
      <Skeleton
        loading={isLoading}
        items={
          <div
            className={classNames(
              "grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px]",
              {
                "mt-[0px]": isMobile,
                "mt-[30px]": !isMobile,
              }
            )}
          >
            <DisplayEmptyItems
              lengthItem={8}
              className="aspect-[162/227] md:aspect-[300/420]"
            />
          </div>
        }
      >
        <div
          className={classNames(
            "grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px]",
            {
              "mt-[0px]": isMobile,
              "mt-[30px]": !isMobile,
            }
          )}
        >
          {content.map((e, i) => {
            const isNew = e.contentSettings.findIndex(
              (i) => i.setting?.key === SETTING_KEY.NEW
            );
            return (
              <Link
                href={`/${e.id}/${toSlug(e.title)}`}
                passHref
                key={`${e.id}-${i}`}
                className=""
              >
                <ItemCard
                  id={i}
                  title={e.title}
                  imageUrl={selectOnlyPcImage(e)}
                  totalEpisode={e.episodeCount}
                  readPageEpisode={e.countUserContent}
                  isNew={isNew > -1}
                  // topRank={i + 1}
                  isEnd={isEnd(e)}
                  isLike={e.isLiked}
                  author={e.author.name}
                  haveNewEpisode={e.haveNewEpisode}
                  genres={e.genre}
                  isFifteen={e.isFifteen}
                  isAdult={e.isAdult}
                  classNameCard="aspect-[162/227] md:aspect-[300/420]"
                />
              </Link>
            );
          })}
          {!isLoading &&
            hasMore &&
            content.length > 0 &&
            content.length % 4 !== 0 && (
              <DisplayEmptyItems
                lengthItem={4 - (content.length % 4)}
                className="aspect-[162/227] md:aspect-[300/420]"
              />
            )}
        </div>
      </Skeleton>

      {/* Loading more indicator */}
      {!isLoading && isLoadingMore && (
        <div className="grid grid-cols-2 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[30px]">
          <DisplayEmptyItems
            lengthItem={4}
            className="aspect-[162/227] md:aspect-[300/420]"
          />
        </div>
      )}

      {/* Intersection observer trigger element */}
      {!isLoading && hasMore && (
        <div ref={ref} className="h-10 w-full mt-[50px]" />
      )}
      {/* <DailySection /> */}
    </div>
  );
};

export default ForYouSection;
