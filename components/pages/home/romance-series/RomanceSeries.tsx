"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import { useTranslations } from "next-intl";

const RomanceSeries = () => {
  const t = useTranslations("common");
  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[30px]">
      <DisplayCardListWrapper
        title={t("home.more_series_2")}
        onClickButtonRight={() => {}}
      >
        <DisplayCardList data={[]} />
      </DisplayCardListWrapper>
    </div>
  );
};

export default RomanceSeries;
