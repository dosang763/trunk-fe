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

const BestCompletedSeries = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { contentCompletedPreview } = useAppSelector((state) => state.content);

  useEffect(() => {
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.COMPLETED,
        page: 1,
        limit: 4,
      })
    );
  }, [dispatch]);

  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[60px]">
      <DisplayCardListWrapper title={t("home.best_completed_series")}>
        <Skeleton
          loading={false}
          items={
            <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
              <DisplayEmptyItems lengthItem={4} className="h-[455px]" />
            </div>
          }
        >
          <DisplayCardList
            data={contentCompletedPreview.map((i) => ({
              imageUrl: i.imagePc,
              title: i.title,
              id: i.id,
            }))}
          />
        </Skeleton>
      </DisplayCardListWrapper>
    </div>
  );
};

export default BestCompletedSeries;
