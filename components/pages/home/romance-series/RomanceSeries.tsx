"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import { useTranslations } from "next-intl";

const MoreSeries = () => {
  const t = useTranslations("common");
  return (
    <>
      <div className="container max-w-7xl mx-auto mt-[60px]">
        <DisplayCardListWrapper title={t("home.more_series_2")}>
          <DisplayCardList data={[]} />
        </DisplayCardListWrapper>
      </div>
    </>
  );
};

export default MoreSeries;
