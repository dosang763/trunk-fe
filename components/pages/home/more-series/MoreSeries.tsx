"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";

const MoreSeries = () => {
  return (
    <>
      {Array.from({ length: 2 }, (_, index) => index).map((e) => (
        <div
          key={e + 100}
          className="container max-w-7xl mx-auto px-5 mt-[60px]"
        >
          <div className="container max-w-7xl mx-auto mt-[60px]">
            <DisplayCardListWrapper title="😊😢 Drama > A deep and emotional journey through life’s joys and sorrows!">
              <DisplayCardList data={[]} />
            </DisplayCardListWrapper>
          </div>
        </div>
      ))}
    </>
  );
};

export default MoreSeries;
