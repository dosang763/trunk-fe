"use client";

import { Link } from "@/i18n/routing";
import NoticeSection from "../../common/NoticeSection";
import ItemCard from "@/components/common/ItemCard";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useLayoutEffect, useMemo, useState } from "react";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { SETTING_KEY } from "@/constants/enum";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { useTranslations } from "next-intl";
import { toSlug } from "@/utils";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const NewSection = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { contentClassification } = useAppSelector((state) => state.content);
  const [isLoading, setIsLoading] = useState(false);
  const { getReadTime } = UseRecentlyContentRead();
  const { selectOnlyPcImage } = useSelectImageByMode();

  const content = useMemo(() => {
    // Generate unique key using settingKey
    const classificationKey = SETTING_KEY.NEW;
    const classificationData = contentClassification?.[classificationKey] || [];
    return classificationData[0]?.contents || [];
  }, [contentClassification]);

  useLayoutEffect(() => {
    (async () => {
      setIsLoading(true);
      await dispatch(
        contentAsyncActions.getContentClassification({
          settingKey: SETTING_KEY.NEW,
        })
      ).finally(() => setIsLoading(false));
    })();
    // contentClassification is stored separately by settingKey,
    // so cleanup reset is not needed
  }, [dispatch]);

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-[30px]">
      <NoticeSection
        title={t("new.new-title")}
        description={t("daily.daily-calendar-description")}
        className="hidden sm:flex mb-[30px]"
      />
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
            <DisplayEmptyItems
              lengthItem={8}
              className="h-[230px] md:h-[455px]"
            />
          </div>
        }
      >
        <div className="grid grid-cols-1 min-same-xs:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
          {content.map((e, i) => {
            const isNew = e.contentSettings.findIndex(
              (i) => i.setting?.key === SETTING_KEY.NEW
            );
            const isPopular = e.contentSettings.findIndex(
              (i) => i.setting?.key === SETTING_KEY.POPULAR
            );

            return (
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
                  isNew={isNew > -1}
                  isPopular={isPopular > -1}
                  isLike={e.isLiked}
                />
              </Link>
            );
          })}
        </div>
      </Skeleton>
    </div>
  );
};

export default NewSection;
