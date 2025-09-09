"use client";

import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";

const SaleNow = () => {
  return (
    <div className="bg-tint dark:bg-tint1 mt-[60px]">
      <div className="container max-w-7xl mx-auto px-5 py-[50px]">
        <DisplayCardListWrapper title="What's on Sale Now?">
          <DisplayCardList data={[]} />
        </DisplayCardListWrapper>
      </div>
    </div>
  );
};

export default SaleNow;
