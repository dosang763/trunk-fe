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

const DailySection = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { contentClassification } = useAppSelector((state) => state.content);
  const updateQuery = useQueryUpdater();
  const searchParams = useSearchParams();
  const dataFilter = Object.fromEntries(searchParams.entries()) as {
    dayFilter: EDAYS | string;
  };
  const { getReadTime } = UseRecentlyContentRead();

  const [isLoading, setIsLoading] = useState(false);
  const list = useMemo(() => {
    const allContents = contentClassification?.reduce((prev, curr) => {
      return [...prev, ...curr.contents];
    }, [] as IContentContent[]);

    // Loại bỏ duplicate dựa trên id
    const uniqueContents = allContents
      ?.filter(
        (content, index, self) =>
          index === self.findIndex((c) => c.id === content.id)
      )
      // hot fix
      .sort((a, b) => b.id - a.id);

    return uniqueContents;
  }, [contentClassification]);

  useLayoutEffect(() => {
    (async () => {
      setIsLoading(true);
      dispatch(
        contentAsyncActions.getContentClassification({
          settingKey: SETTING_KEY.ALL,
          // hot fix
          limit: 1000,
        })
      ).finally(() => setIsLoading(false));
    })();
  }, [dataFilter.dayFilter, dispatch]);

  const getStatus = (key: SETTING_KEY, content: IContentContent) => {
    return (
      content?.contentSettings?.findIndex((i) => i.setting?.key === key) > -1
    );
  };

  const categories = useMemo(() => {
    return ["drama", "romance"];
  }, [list]);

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

  console.log(list, "list");
  return (
    <>
      <div>
        <div className="container max-w-6xl1 mx-auto px-5 pt-5">
          {/* <DayOfWeekFilter
            selectedDay={dataFilter.dayFilter}
            onClick={(dayFilter) => updateQuery({ dayFilter })}
          /> */}
        </div>
      </div>
      <div className="container max-w-6xl1 mx-auto px-5 pt-[30px]">
        {/* <NoticeSection
          title={t("daily.daily-calendar")}
          description={t("daily.daily-calendar-description")}
          className="hidden sm:flex mb-[30px]"
        /> */}
        <Skeleton
          loading={isLoading}
          items={
            <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
              <DisplayEmptyItems
                lengthItem={8}
                className="h-[230px] md:h-[455px]"
              />
            </div>
          }
        >
          <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
            {list?.length
              ? list.map((e, i) => (
                  <Link href={`/episode/${e.id}`} passHref key={i} className="">
                    <ItemCard
                      id={i}
                      title={e.title}
                      imageUrl={e.imagePc}
                      totalEpisode={e.episodeCount}
                      readPageEpisode={getReadTime(e.id)}
                      isNew={isNew(e)}
                      isPopular={getStatus(SETTING_KEY.POPULAR, e)}
                      categories={categories}
                      isFifteen={e.isFifteen}
                      isAdult={e.isAdult}
                      isEnd={isEnd(e)}
                      isLike={e.isLiked}
                      author={e.author.name}
                      haveNewEpisode={e.haveNewEpisode}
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
