"use client";

import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import { TContentSearchData } from "@/services/content/types/Content.type";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useEffect, useMemo } from "react";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import classNames from "classnames";
import Image from "next/image";

const PopularSameGenre = () => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { contentDetail, popularSameGenre, isLoadingPopularSameGenre } = useAppSelector((state) => state.content);
  const [isMobile] = useWindowResizeMobile(1280);

  // Get all genre IDs from the current content
  const genreIds = useMemo(() => {
    const ids: number[] = [];
    
    // Get from contentGenres (multiple genres)
    if (contentDetail?.content?.contentGenres && contentDetail.content.contentGenres.length > 0) {
      contentDetail.content.contentGenres.forEach((contentGenre) => {
        if (contentGenre?.genreId) {
          ids.push(contentGenre.genreId);
        }
      });
    }
    
    // Fallback to single genre if contentGenres is empty
    if (ids.length === 0 && contentDetail?.content?.genre?.id) {
      ids.push(contentDetail.content.genre.id);
    }
    
    return ids;
  }, [contentDetail]);

  const currentContentId = useMemo(() => {
    return contentDetail?.content?.id;
  }, [contentDetail]);

  useEffect(() => {
    if (genreIds.length === 0 || !currentContentId) {
      return;
    }

    dispatch(
      contentAsyncActions.getPopularSameGenre({
        genreIds,
        currentContentId,
      })
    );
  }, [dispatch, genreIds, currentContentId]);

  const popularWorks = popularSameGenre || [];

  if (genreIds.length === 0 || (!isLoadingPopularSameGenre && popularWorks.length === 0)) {
    return null;
  }

  const isNew = (content: TContentSearchData) => {
    return (
      content.settingClassification.findIndex(
        (i) => i.setting?.key === SETTING_KEY.NEW
      ) > -1
    );
  };

  const isEnd = (content: TContentSearchData) => {
    return (
      content.settingClassification.findIndex(
        (i) => i.setting?.key === SETTING_KEY.COMPLETED
      ) > -1
    );
  };

  return (
    <div className="w-full xl:w-[375px] mt-8 xl:mt-8">
      <h3
        className={classNames(
          "font-bold text-lg mb-5",
          isMobile ? "text-white px-5" : "text-primary2 dark:text-white xl:px-0"
        )}
      >
        You Might Like This Too
      </h3>
      <Skeleton
        loading={isLoadingPopularSameGenre}
        items={
          <div
            className={classNames(
              "flex flex-col gap-5",
              {
                "px-5": isMobile,
              }
            )}
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="w-[90px] h-[128px] xl:w-[110px] xl:h-[156px] bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20 animate-pulse" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        }
      >
        <div
          className={classNames(
            "flex flex-col gap-5",
            {
              "px-5": isMobile,
            }
          )}
        >
          {popularWorks.map((content, index) => (
            <Link
              href={`/episode/${content.id}`}
              passHref
              key={`${content.id}-${index}`}
              className="flex gap-3 hover:opacity-80 transition-opacity"
            >
              {/* Image with badges */}
              <div className="relative w-[90px] h-[128px] lg:w-[110px] lg:h-[156px] shrink-0 rounded overflow-hidden">
                <Image
                  src={content.imagePc || content.imageMobile || ""}
                  alt={content.title}
                  fill
                  sizes="(max-width: 1280px) 90px, 110px"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0">
                  {isEnd(content) && (
                    <div className="absolute top-1.5 left-1.5 bg-gray-800/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      END
                    </div>
                  )}
                  {(content.isFifteen || content.isAdult) && (
                    <div className="absolute top-1.5 right-1.5 bg-gray-800/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {content.isFifteen ? "15+" : "18+"}
                    </div>
                  )}
                  {content.haveNewEpisode && (
                    <div className="absolute bottom-1.5 right-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      UP
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 flex flex-col min-w-0">
                <h4 className="font-bold text-sm text-primary2 dark:text-white line-clamp-1 mb-1">
                  {content.title}
                </h4>
                <p className="text-xs text-secondary/60 dark:text-neutral-gray8/60 mb-1.5">
                  {content.author?.name || ""}
                </p>
                <p className="text-xs text-secondary/60 dark:text-neutral-gray8/60 line-clamp-3">
                  {content.description || ""}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Skeleton>
    </div>
  );
};

export default PopularSameGenre;

