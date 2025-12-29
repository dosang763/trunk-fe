"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useEffect, useMemo } from "react";
import { useTranslations } from "next-intl";
import { IContentContent } from "@/services/content/ContentService.type";
import useAuth from "@/hooks/useAuth";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const NewRelease = () => {
  const dispatch = useAppDispatch();
  const { contentClassification } = useAppSelector((state) => state.content);
  const { getReadTime } = UseRecentlyContentRead();
  const t = useTranslations("common");
  const { isAuth } = useAuth();
  const { selectOnlyPcImage } = useSelectImageByMode();
  const content = useMemo(() => {
    // Generate unique key using settingKey
    const classificationKey = SETTING_KEY.NEW;
    const classificationData = contentClassification?.[classificationKey] || [];
    return classificationData[0]?.contents || [];
  }, [contentClassification]);

  useEffect(() => {
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.NEW,
        page: 1,
        limit: 4,
      })
    );
  }, [dispatch]);

  // Refetch API when isAuth changes
  useEffect(() => {
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.NEW,
        page: 1,
        limit: 4,
      })
    );
  }, [dispatch, isAuth]);

  const isEnd = (content: IContentContent) => {
    return (
      content.contentSettings.findIndex(
        (i) => i.setting?.key === SETTING_KEY.COMPLETED
      ) > -1
    );
  };

  const isNew = (content: IContentContent) => {
    return (
      content.contentSettings.findIndex(
        (i) => i.setting?.key === SETTING_KEY.NEW
      ) > -1
    );
  };

  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[20px] md:mt-[30px]">
      <DisplayCardListWrapper title={t("home.new_release")}>
        <Skeleton
          loading={false}
          items={
            <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
              <DisplayEmptyItems
                lengthItem={4}
                className="aspect-[162/227] md:aspect-[300/420]"
              />
            </div>
          }
        >
          <DisplayCardList
            data={content.map((i) => ({
              imageUrl: selectOnlyPcImage(i),
              title: i.title,
              id: i.id,
              totalEpisode: i.episodeCount,
              readPageEpisode: getReadTime(i.id),
              isFifteen: i.isFifteen,
              isAdult: i.isAdult,
              isEnd: isEnd(i),
              isNew: isNew(i),
              isLike: i.isLiked,
            }))}
          />
        </Skeleton>
      </DisplayCardListWrapper>
    </div>
  );
};

export default NewRelease;
