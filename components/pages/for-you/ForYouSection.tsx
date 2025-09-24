"use client";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import GenreFilter from "@/components/common/GenreFilter";
import ItemCard from "@/components/common/ItemCard";
import NoticeSection from "@/components/common/NoticeSection";
import Skeleton from "@/components/common/Skeleton";
import { SETTING_KEY } from "@/constants/enum";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { Link } from "@/i18n/routing";
import { useLayoutEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import DailySection from "../daily/DailySection";

const ForYouSection = () => {
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { contentClassification } = useAppSelector((state) => state.content);
  const [isLoading, setIsLoading] = useState(false);
  const [genreFilter, setGenreFilter] = useState<number>(-1);
  const { getReadTime } = UseRecentlyContentRead();

  const content = useMemo(
    () => contentClassification?.[0]?.contents || [],
    [contentClassification]
  );

  useLayoutEffect(() => {
    setIsLoading(true);
    dispatch(
      contentAsyncActions.getContentClassification({
        settingKey: SETTING_KEY.POPULAR,
        genreId: genreFilter === -1 ? undefined : genreFilter,
      })
    ).finally(() => setIsLoading(false));
    return () => {
      dispatch(contentActions.resetcontentClassification());
    };
  }, [dispatch, genreFilter]);

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 sm:pt-[30px]">
      <NoticeSection
        title={t("for-you.for-you-title")}
        description={t("for-you.for-you-description")}
        className="hidden sm:flex"
      />

      <DailySection />
    </div>
  );
};

export default ForYouSection;
