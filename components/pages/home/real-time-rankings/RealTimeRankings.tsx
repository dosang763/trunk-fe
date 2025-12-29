"use client";

import DisplayCardList from "@/components/common/DisplayCardList"; // IDataCardItem,
import DisplayCardListWrapper from "../../../common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

const RealTimeRankings = () => {
  // const mockData: IDataCardItem[] = [
  //   {
  //     id: 1,
  //     title: "Test",
  //     imageUrl: "https://example.com/images/rain-pc.jpg",
  //   },
  //   {
  //     id: 2,
  //     title: "Test",
  //     imageUrl: "https://example.com/images/rain-pc.jpg",
  //   },
  // ];
  const t = useTranslations("common");
  const router = useRouter();
  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[20px] md:mt-[30px]">
      <DisplayCardListWrapper
        title={t("home.real_time_rank")}
        onClickButtonRight={() => router.push("/popular")}
      >
        <Skeleton
          loading={true}
          items={
            <div className="grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px]">
              <DisplayEmptyItems
                lengthItem={4}
                className="h-[230px] sm:h-[455px]"
              />
            </div>
          }
        >
          <DisplayCardList data={[]} withTopRank />
        </Skeleton>
      </DisplayCardListWrapper>
    </div>
  );
};

export default RealTimeRankings;
