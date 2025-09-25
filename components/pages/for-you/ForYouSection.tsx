"use client";

import NoticeSection from "@/components/common/NoticeSection";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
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

  // useLayoutEffect(() => {
  //   setIsLoading(true);s
  //   dispatch(
  //     contentAsyncActions.getContentClassification({
  //       settingKey: SETTING_KEY.POPULAR,
  //       genreId: genreFilter === -1 ? undefined : genreFilter,
  //     })
  //   ).finally(() => setIsLoading(false));
  //   return () => {
  //     dispatch(contentActions.resetcontentClassification());
  //   };
  // }, [dispatch, genreFilter]);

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
