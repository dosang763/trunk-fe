"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import { useTranslations } from "next-intl";

const MoreSeries = () => {
  const t = useTranslations("common");
  return (
    <>
      {Array.from({ length: 2 }, (_, index) => index).map((e) => (
        <div
          key={e + 100}
          className="container max-w-7xl mx-auto px-5 mt-[60px]"
        >
          <div className="container max-w-7xl mx-auto mt-[60px]">
            <DisplayCardListWrapper title={t("home.more_series")}>
              <DisplayCardList data={[]} />
            </DisplayCardListWrapper>
          </div>
        </div>
      ))}
    </>
  );
};

export default MoreSeries;
