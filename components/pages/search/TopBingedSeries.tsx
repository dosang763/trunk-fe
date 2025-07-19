import DisplayCardList from "@/components/common/DisplayCardList";
import DisplayCardListWrapper from "@/components/common/DisplayCardListWrapper";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";

interface TopBingedSeriesProps {
  className?: string;
}
const TopBingedSeries = ({ className }: TopBingedSeriesProps) => {
  return (
    <DisplayCardListWrapper title="Top Binged Series" className={className}>
      <Skeleton
        loading={true}
        items={
          <div className="grid grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[15px]">
            <DisplayEmptyItems
              lengthItem={4}
              className="h-[230px] sm:h-[455px]"
            />
          </div>
        }
      >
        <DisplayCardList
          data={[]}
          withTopRank
          // className="h-[230px] sm:h-[455px]"
        />
      </Skeleton>
    </DisplayCardListWrapper>
  );
};

export default TopBingedSeries;
