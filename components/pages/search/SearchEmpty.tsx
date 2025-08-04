import Search36Icon from "@/public/icons/search36.svg";

import classNames from "classnames";
import TopBingedSeries from "./TopBingedSeries";

interface SearchEmptyProps {
  className?: string;
}
const SearchEmpty = ({ className }: SearchEmptyProps) => {
  return (
    <>
      <div
        className={classNames(
          "bg-tertiary/8 flex justify-center items-center rounded-lg",
          className
        )}
      >
        <div className="py-[50px] text-center">
          <Search36Icon className="mx-auto mb-5!" />
          <div className="text-huge font-bold text-primary2">
            Sorry, no titles found
          </div>
          <div className="text-sm leading-5 font-medium mt-[5px] text-secondary/60">
            We couldn’t find any matches.
            <br />
            try searching for another title.
          </div>
        </div>
      </div>
      <TopBingedSeries className="my-[30px] justify-center text-[24px] leading-[28px]" />
    </>
  );
};

export default SearchEmpty;
