"use client";

import { Link } from "@/i18n/routing";
import DisplayEmptyItems from "./DisplayEmptyItems";
import ItemCard from "./ItemCard";

export interface IDataCardItem {
  id: number;
  imageUrl: string;
  title?: string;
  description?: string;
  author?: string;
  totalEpisode?: number;
  readPageEpisode?: number;
  topRank?: number;
  isNew?: boolean;
  isPopular?: boolean;
  isUp?: boolean;
  categories?: string[];
  isFifteen?: boolean;
  isAdult?: boolean;
  isLike?: boolean;
  haveNewEpisode?: boolean;
}

interface IDisplayCardListProps {
  data: IDataCardItem[];
  isGenEmptyItems?: boolean;
  itemLength?: number;
  withTopRank?: boolean;
  className?: string;
}

const DisplayCardList = ({
  data,
  itemLength = 4,
  withTopRank,
  className,
}: IDisplayCardListProps) => {
  const list = data && data.length ? data.slice(0, itemLength) : [];
  const iterationsLength =
    itemLength - list.length > 0 ? itemLength - list.length : 0;
  return (
    <div
      className={`grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-[13.33px] mt-[15px] ${
        className ?? ""
      }`}
    >
      {list.map((item, index) => {
        return (
          <Link href={`/episode/${item.id}`} passHref key={item.id}>
            <ItemCard
              {...item}
              topRank={withTopRank ? index + 1 : undefined}
              // classNameCard="!h-[340px] !w-[240px]"
            />
          </Link>
        );
      })}
      {iterationsLength > 0 && (
        <DisplayEmptyItems
          lengthItem={iterationsLength}
          className="h-[230px] sm:h-[427px]"
        />
      )}
    </div>
  );
};

export default DisplayCardList;
