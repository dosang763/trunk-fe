import React, { useRef, useEffect, useCallback } from "react";
import cn from "classnames";
import Image from "next/image";
import { useAppSelector, useAppDispatch } from "../hooks/common";
import CharacterItem from "./CharacterItem";
import marketplaceApi from "../services/query/endpoints/marketplace";
import { characterActions } from "../features/marketplace/characterSlice";
import { removeEmptyProperties } from "../utils/common";
import { marketplaceActions } from "../features/marketplace/marketplaceSlice";
import { ROUTER } from "../constants/route";
import { PREVIOUS_PAGE_KEY } from "../features/route/routeSlice";

const CharacterList = () => {
  const dispatch = useAppDispatch();
  const { data, page, limit, totalPage, total } = useAppSelector((state) => state.character);
  const { filter } = useAppSelector((state) => state.marketplace);
  const { characterFilter } = useAppSelector((state) => state.sidebar);

  const [getCharacter, { isFetching }] = marketplaceApi.useLazyGetCharacterQuery();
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
        dispatch(characterActions.handleIncrementPage());
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [page, totalPage, isBottom, dispatch, isFetching]);

  useEffect(() => {
    getCharacter(
      removeEmptyProperties({
        limit,
        page,
        keyword: filter.keyword,
        direction: filter.direction,
        ...characterFilter,
        rarity: characterFilter.rarity.toString(),
      }),
    );
  }, [getCharacter, page, limit, filter.keyword, filter.direction, characterFilter]);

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
          {data.map((character, index) => (
            <div
              key={index}
              className="flex justify-center"
              onClick={() => localStorage.removeItem(PREVIOUS_PAGE_KEY)}
            >
              <CharacterItem
                image={character.nft.thumbnailUrl}
                title={character.nft.id.toString()}
                link={`${ROUTER.MARKET_CHARACTER}/${character.nft.id}`}
                priceAmount={character.nft.price}
                priceToken={character.nft.token}
                earningAmount={character.averageEarning}
                earningToken={character.typeTokenEarning}
                level={character.level}
                className="max-w-[335px] sm:max-w-[265px]"
                rarity={character.rarity}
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
          <div className="text-h6 dark:text-white/30 text-black/30 mt-2">No items</div>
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

export default CharacterList;
