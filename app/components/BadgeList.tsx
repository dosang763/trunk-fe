import React, { useRef, useEffect, useCallback, useContext } from "react";
import cn from "classnames";
import Image from "next/image";
import { useAppSelector, useAppDispatch } from "../hooks/common";
import marketplaceApi from "../services/query/endpoints/marketplace";
import { badgeActions } from "../features/marketplace/badgeSlice";
import { removeEmptyProperties } from "../utils/common";
import { marketplaceActions } from "../features/marketplace/marketplaceSlice";
import { ROUTER } from "../constants/route";
import { TBenefitType } from "../classes/User";
import BadgeItem from "./BadgeItem";
import AppContext from "../contexts/AppContext";

const BadgeList = () => {
  const dispatch = useAppDispatch();
  const { data, page, limit, totalPage, total } = useAppSelector((state) => state.badge);
  const { filter } = useAppSelector((state) => state.marketplace);
  const { badgeFilter } = useAppSelector((state) => state.sidebar);
  const [getBadge, getBadgeResult] = marketplaceApi.useLazyGetBadgeQuery();
  const listRef = useRef<HTMLDivElement>(null);
  const { lang } = useContext(AppContext).state;

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isBottom(listRef) && page < totalPage && !getBadgeResult.isFetching) {
        dispatch(badgeActions.handleIncrementPage());
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [page, totalPage, isBottom, dispatch, getBadgeResult.isFetching]);

  useEffect(() => {
    getBadge(
      removeEmptyProperties({
        limit,
        page,
        keyword: filter.keyword,
        direction: filter.direction,
        ...badgeFilter,
      }),
    );
  }, [getBadge, page, limit, filter.keyword, filter.direction, badgeFilter]);

  useEffect(() => {
    dispatch(marketplaceActions.setTotalItems(total));
  }, [dispatch, total]);

  return (
    <>
      {data.length > 0 && (
        <div
          className={cn("grid grid-cols-[repeat(auto-fill,minmax(265px,5fr))] gap-4 lg:gap-y-12")}
          ref={listRef}
        >
          {data.map((badge, index) => (
            <div key={index} className="flex justify-center">
              <BadgeItem
                image={badge.nft.thumbnailUrl}
                title={badge.name}
                link={`${ROUTER.MARKET_BADGE}/${badge.nft.id}`}
                priceAmount={badge.nft.price}
                priceToken={badge.nft.token}
                benefitAmount={badge.benefitAmount}
                benefitType={badge.benefitType as TBenefitType}
                idItem={badge.nft.id}
                className="max-w-[335px] sm:max-w-[265px]"
                groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
              />
            </div>
          ))}
        </div>
      )}
      {!getBadgeResult.isFetching && data.length === 0 && (
        <div className="flex flex-col flex-grow justify-center items-center mt-8">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
            alt=""
            height="150px"
            width="150px"
          />
          <div className="text-h6 dark:text-white/30 text-black/30 mt-2">
            {lang["common/no-items"]}
          </div>
        </div>
      )}
      {getBadgeResult.isFetching && (
        <div className="flex flex-col flex-grow justify-center items-center mt-6">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      )}
    </>
  );
};

export default BadgeList;
