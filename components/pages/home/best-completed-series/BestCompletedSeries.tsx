"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { IContentContent } from "@/services/content/ContentService.type";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const BestCompletedSeries = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { contentCompletedPreview } = useAppSelector((state) => state.content);
  const { selectOnlyPcImage } = useSelectImageByMode();

  useEffect(() => {
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.COMPLETED,
        page: 1,
        limit: 4,
      })
    );
  }, [dispatch]);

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
    <div className="container max-w-7xl mx-auto px-5 mt-[60px]">
      <DisplayCardListWrapper title={t("home.best_completed_series")}>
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
            data={contentCompletedPreview.map((i) => ({
              imageUrl: selectOnlyPcImage(i),
              title: i.title,
              id: i.id,
              isFifteen: i.isFifteen,
              isAdult: i.isAdult,
              isEnd: isEnd(i),
              isNew: isNew(i),
            }))}
          />
        </Skeleton>
      </DisplayCardListWrapper>
    </div>
  );
};

export default BestCompletedSeries;
