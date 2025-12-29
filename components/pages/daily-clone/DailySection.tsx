"use client";

import ItemCard from "@/components/common/ItemCard";
import DayOfWeekFilter from "./DayOfWeekFilter";
import NoticeSection from "../../common/NoticeSection";
import { EDAYS, SETTING_KEY } from "@/constants/enum";
import useQueryUpdater from "@/hooks/useQueryUpdater";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/routing";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useLayoutEffect, useMemo, useState } from "react";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { IContentContent } from "@/services/content/ContentService.type";
import dayjs from "dayjs";
import Skeleton from "@/components/common/Skeleton";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { useTranslations } from "next-intl";
import { toSlug } from "@/utils";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const DailySection = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { dailyCalendar } = useAppSelector((state) => state.content);
  const updateQuery = useQueryUpdater();
  const searchParams = useSearchParams();
  const dataFilter = Object.fromEntries(searchParams.entries()) as {
    dayFilter: EDAYS | string;
  };
  const { getReadTime } = UseRecentlyContentRead();
  const { selectOnlyPcImage } = useSelectImageByMode();

  const [isLoading, setIsLoading] = useState(false);
  const list = useMemo(() => {
    return dailyCalendar?.contents.reduce((prev, curr) => {
      return [...prev, ...curr.contents];
    }, [] as IContentContent[]);
  }, [dailyCalendar?.contents]);

  useLayoutEffect(() => {
    (async () => {
      setIsLoading(true);
      dispatch(
        contentAsyncActions.getDailyCalendar({
          key: dataFilter.dayFilter,
        })
      ).finally(() => setIsLoading(false));
    })();
  }, [dataFilter.dayFilter, dispatch]);

  const getStatus = (key: SETTING_KEY, content: IContentContent) => {
    return (
      content?.contentSettings?.findIndex((i) => i.setting?.key === key) > -1
    );
  };

  const isNewRelease = (content: IContentContent) => {
    const now = dayjs();
    const releaseDate = dayjs(content.expectedReleaseDate).add(1, "day");
    return now.isBefore(releaseDate);
  };

  return (
    <>
      <div className="border-b border-secondary/18 dark:border-neutral-gray8/16">
        <div className="container max-w-6xl1 mx-auto px-5 pt-5">
          <DayOfWeekFilter
            selectedDay={dataFilter.dayFilter}
            onClick={(dayFilter) => updateQuery({ dayFilter })}
          />
        </div>
      </div>
      <div className="container max-w-6xl1 mx-auto px-5 pt-[30px]">
        <NoticeSection
          title={t("daily.daily-calendar")}
          description={t("daily.daily-calendar-description")}
          className="hidden sm:flex mb-[30px]"
        />
        <Skeleton
          loading={isLoading}
          items={
            <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
              <DisplayEmptyItems
                lengthItem={8}
                className="aspect-[162/227] md:aspect-[300/420]"
              />
            </div>
          }
        >
          <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
            {list?.length
              ? list.map((e, i) => (
                  <Link
                    href={`/${e.id}/${toSlug(e.title)}`}
                    passHref
                    key={i}
                    className=""
                  >
                    <ItemCard
                      id={i}
                      title={e.title}
                      imageUrl={selectOnlyPcImage(e)}
                      totalEpisode={e.episodeCount}
                      readPageEpisode={getReadTime(e.id)}
                      isNew={isNewRelease(e)}
                      isPopular={getStatus(SETTING_KEY.POPULAR, e)}
                      isLike={e.isLiked}
                    />
                  </Link>
                ))
              : null}
          </div>
        </Skeleton>
      </div>
    </>
  );
};

export default DailySection;
