"use client";

import { Link } from "@/i18n/routing";
import { toSlug } from "@/utils";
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
  customClassNameCard?: string;
}

interface IDisplayCardListProps {
  data: IDataCardItem[];
  isGenEmptyItems?: boolean;
  itemLength?: number;
  withTopRank?: boolean;
  className?: string;
  customClassNameCard?: string;
  cssTitle?: string;
  cssAuthor?: string;
  classNameEmptyItems?: string;
  isTopSeries?: boolean;
  isMobile?: boolean;
}

const DisplayCardList = ({
  data,
  itemLength = 4,
  withTopRank,
  className,
  customClassNameCard,
  cssTitle,
  cssAuthor,
  classNameEmptyItems,
  isTopSeries,
  isMobile,
}: IDisplayCardListProps) => {
  const list = data && data.length ? data.slice(0, itemLength) : [];
  const iterationsLength =
    itemLength - list.length > 0 ? itemLength - list.length : 0;
  return (
    <div
      className={`grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[15px] ${
        className ?? ""
      }`}
    >
      {list.map((item, index) => {
        return (
          <Link
            href={`/${item.id}/${toSlug(item.title ?? "")}`}
            passHref
            key={item.id}
          >
            <ItemCard
              {...item}
              topRank={withTopRank ? index + 1 : undefined}
              classNameCard={customClassNameCard}
              cssTitle={cssTitle}
              cssAuthor={cssAuthor}
              classNameEmptyItems={classNameEmptyItems}
            />
          </Link>
        );
      })}
      {iterationsLength > 0 &&
        (isTopSeries ? (
          <DisplayEmptyItems
            lengthItem={iterationsLength}
            className={
              isMobile
                ? "w-full !aspect-[162/227] !md:aspect-[238/333]"
                : "h-[230px] !aspect-[162/227] !md:aspect-[238/333]"
            }
          />
        ) : (
          <DisplayEmptyItems
            lengthItem={iterationsLength}
            className="!aspect-[162/227] !md:aspect-[238/333]"
          />
        ))}
    </div>
  );
};

export default DisplayCardList;
