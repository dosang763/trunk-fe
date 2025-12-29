"use client";

import { SETTING_KEY } from "@/constants/enum";
import { IContentContent } from "@/services/content/ContentService.type";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useEffect, useMemo } from "react";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import classNames from "classnames";
import Image from "next/image";
import { toSlug } from "@/utils";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const PopularSameGenre = () => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { contentDetail, popularSameGenre } = useAppSelector(
    (state) => state.content
  );
  const { safeMode } = useAppSelector((state) => state.auth);
  const { selectOnlyPcImage } = useSelectImageByMode();
  const [isMobile] = useWindowResizeMobile(1280);

  const genreId = useMemo(() => {
    if (!contentDetail?.content) {
      return undefined;
    }

    if (
      contentDetail.content.contentGenres &&
      contentDetail.content.contentGenres.length > 0
    ) {
      return contentDetail.content.contentGenres[0]?.genreId;
    }

    if (contentDetail.content.genre?.id) {
      return contentDetail.content.genre.id;
    }

    return undefined;
  }, [contentDetail]);

  const currentContentId = useMemo(() => {
    return contentDetail?.content?.id;
  }, [contentDetail]);

  useEffect(() => {
    if (!genreId || !currentContentId) {
      return;
    }

    dispatch(
      contentAsyncActions.getPopularSameGenre({
        genreId,
        currentContentId,
      })
    );
  }, [dispatch, genreId, currentContentId, safeMode]);

  const popularWorks = popularSameGenre || [];

  if (!genreId || popularWorks.length === 0) {
    return null;
  }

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
    <div className="w-full lg:w-[375px] pt-[50px] lg:pb-[60px]">
      <h3
        className={classNames(
          "font-bold text-lg mb-5",
          isMobile ? "text-white px-5" : "text-primary2 dark:text-white xl:px-0"
        )}
      >
        {t("episode.you-might-like")}
      </h3>
      <div
        className={classNames("flex flex-col gap-[15px]", {
          "px-5": isMobile,
        })}
      >
        {popularWorks.map((content, index) => (
          <Link
            href={`/${content.id}/${toSlug(content.title)}`}
            passHref
            key={`${content.id}-${index}`}
            className="flex gap-3 hover:opacity-80 transition-opacity"
          >
            {/* Image with badges */}
            <div className="relative w-[90px] h-[128px] lg:w-[110px] lg:h-[156px] shrink-0 rounded overflow-hidden">
              <Image
                src={selectOnlyPcImage(content)}
                alt={content.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                unoptimized
                priority
                className="w-full h-full"
              />
              <div className="absolute top-[5px] flex flex-row w-full">
                <div className=" gap-[2px] ml-[5px] hidden lg:flex">
                  {isNew(content) && (
                    <Image
                      src="/images/lable-NEW.png"
                      alt="end"
                      width={34.6}
                      height={20.7}
                      className="w-[30px] h-[18px]"
                    />
                  )}
                  {isEnd(content) && (
                    <Image
                      src="/images/lable-END.png"
                      alt="end"
                      width={34.6}
                      height={20.7}
                      className="w-[30px] h-[18px]"
                    />
                  )}
                </div>
                <div className="absolute right-[5px] hidden lg:block">
                  {/* {renderAgeRating(isFifteen || false, isAdult || false)}
            {} */}
                  {content.isFifteen && (
                    <Image
                      src="/images/lable-more-15.png"
                      alt="end"
                      width={34.6}
                      height={20.7}
                      className="w-[30px] h-[18px]"
                    />
                  )}
                  {content.isAdult && (
                    <Image
                      src="/images/lable-more-18.png"
                      alt="end"
                      width={34.6}
                      height={20.7}
                      className="w-[30px] h-[18px]"
                    />
                  )}
                </div>
              </div>
              <div className="absolute bottom-[5px] right-[5px]">
                {content.haveNewEpisode === true && (
                  <img
                    src="/images/lable-up.png"
                    alt="up"
                    className="w-[24px] h-[18px]"
                  />
                )}
              </div>
            </div>

            <div className="flex-1 flex flex-col min-w-0">
              <h4 className="font-bold text-base text-primary2 dark:text-white line-clamp-1 mb-1">
                {content.title}
              </h4>
              <p className="text-xs text-secondary/60 dark:text-neutral-gray8/30 mb-1.5">
                {content.author?.name || ""}
              </p>
              <p className="text-sm text-secondary/60 dark:text-neutral-gray8/60 line-clamp-3">
                {content.description || ""}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularSameGenre;
