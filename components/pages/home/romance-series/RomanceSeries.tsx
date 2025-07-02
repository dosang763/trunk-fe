"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";

const RomanceSeries = () => {
  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[30px]">
      <DisplayCardListWrapper
        title="💕  Romance > Heart-fluttering stories of love and destiny!"
        onClickButtonRight={() => {}}
      >
        <DisplayCardList data={[]} />
      </DisplayCardListWrapper>
    </div>
  );
};

export default RomanceSeries;
