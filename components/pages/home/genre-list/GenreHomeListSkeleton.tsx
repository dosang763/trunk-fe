import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";

const GenreHomeListSkeleton = () => {
  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[20px] md:mt-[30px]">
      <div className="container max-w-7xl mx-auto">
        <div className="w-1/6 h-[14px] rounded-[20px] bg-skeleton"></div>
        <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-[15px] mt-[15px]">
          <DisplayEmptyItems
            lengthItem={4}
            className="aspect-[162/227] md:aspect-[300/420]"
          />
        </div>
      </div>
    </div>
  );
};

export default GenreHomeListSkeleton;
