"use client";

import DisplayCardList, {
  IDataCardItem,
} from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DayFilter from "./DayFilter";
import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import Skeleton from "@/components/common/Skeleton";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { useTranslations } from "next-intl";
import { SETTING_KEY } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const DailyCalendar = () => {
  const dispatch = useAppDispatch();
  const { dayFilter, dailyCalendarPreview } = useAppSelector(
    (state) => state.content
  );
  const { getReadTime } = UseRecentlyContentRead();
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const { selectOnlyPcImage } = useSelectImageByMode();
  const t = useTranslations("common");

  const contents = useMemo<IDataCardItem[]>(
    () =>
      dailyCalendarPreview && dailyCalendarPreview.contents
        ? dailyCalendarPreview.contents?.map((item) => ({
            imageUrl: selectOnlyPcImage(item),
            title: item.title,
            id: item.id,
            totalEpisode: item.countEpisode,
            readPageEpisode: item.countUserContent,
            isNew:
              item.contentSettings.findIndex(
                (i) => i.setting?.key === SETTING_KEY.NEW
              ) > -1,
            isEnd:
              item.contentSettings.findIndex(
                (i) => i.setting?.key === SETTING_KEY.COMPLETED
              ) > -1,
            isFifteen: item.isFifteen,
            isAdult: item.isAdult,
            isLike: item.isLiked,
            haveNewEpisode: item.haveNewEpisode,
          }))
        : [],
    [dailyCalendarPreview, getReadTime]
  );

  useEffect(() => {
    dispatch(
      contentAsyncActions.getDailyCalendar({
        page: 1,
        limit: 4,
        key: dayFilter,
      })
    );
  }, [dispatch, dayFilter, isAuth, safeMode]);

  return (
    <div className="container max-w-7xl mx-auto px-5 pt-[60px]">
      <DisplayCardListWrapper
        title={t("home.daily_calendar")}
        renderButtonRight={() => (
          <DayFilter
            selectedDay={dayFilter}
            onSelectDay={(day) => dispatch(contentActions.setDay(day))}
          />
        )}
      >
        <Skeleton
          loading={false}
          items={
            <div className="grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
              <DisplayEmptyItems
                lengthItem={4}
                className="aspect-[162/227] md:aspect-[300/420]"
              />
            </div>
          }
        >
          <DisplayCardList data={contents} />
        </Skeleton>
      </DisplayCardListWrapper>
    </div>
  );
};

export default DailyCalendar;
