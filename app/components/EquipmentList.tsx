import React, { useRef, useEffect, useCallback, useContext } from "react";
import cn from "classnames";
import Image from "next/image";
import { useAppSelector, useAppDispatch } from "../hooks/common";
import EquipmentItem from "./EquipmentItem";
import marketplaceApi from "../services/query/endpoints/marketplace";
import { equipmentActions } from "../features/marketplace/equipmentSlice";
import { removeEmptyProperties } from "../utils/common";
import { marketplaceActions } from "../features/marketplace/marketplaceSlice";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";

const EquipmentList = () => {
  const dispatch = useAppDispatch();
  const { data, page, limit, totalPage, total } = useAppSelector((state) => state.equipment);
  const { filter } = useAppSelector((state) => state.marketplace);
  const { equipmentFilter } = useAppSelector((state) => state.sidebar);
  const { lang } = useContext(AppContext).state;

  const [getEquipment, { isFetching }] = marketplaceApi.useLazyGetEquipmentQuery();
  const listRef = useRef<HTMLDivElement>(null);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isBottom(listRef) && page < totalPage && !isFetching) {
        dispatch(equipmentActions.handleIncrementPage());
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [page, totalPage, isBottom, dispatch, isFetching]);

  useEffect(() => {
    getEquipment(
      removeEmptyProperties({
        limit,
        page,
        keyword: filter.keyword,
        direction: filter.direction,
        ...equipmentFilter,
        slot: equipmentFilter.slot.toString(),
      }),
    );
  }, [equipmentFilter, filter.direction, filter.keyword, getEquipment, limit, page]);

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
          {data.map((equipment, index) => (
            <div key={index} className="flex justify-center">
              <EquipmentItem
                image={equipment.nft.thumbnailUrl}
                title={equipment.nft.id.toString()}
                link={`${ROUTER.MARKET_EQUIPMENT}/${equipment.nft.id}`}
                priceAmount={equipment.nft.price}
                priceToken={equipment.nft.token}
                bonusAmount={equipment.bonus}
                bonusAttribute={equipment.itemType}
                level={equipment.level}
                className="max-w-[335px] sm:max-w-[265px]"
                groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
              />
            </div>
          ))}
        </div>
      )}
      {!isFetching && data.length === 0 && (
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
      {isFetching && (
        <div className="flex flex-col flex-grow justify-center items-center mt-6">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      )}
    </>
  );
};

export default EquipmentList;
