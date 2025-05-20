import classNames from "classnames";
import React, { useCallback, useContext, useEffect, useRef } from "react";
import { TCollectionCharacters } from "../classes/User";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { collectionActions } from "../features/profile/collectionSlice";
import { BACK_TO_MY_COLLECTION, PREVIOUS_PAGE_KEY } from "../features/route/routeSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import badgeApi from "../services/query/endpoints/badge";
import characterApi from "../services/query/endpoints/character";
import equipmentApi from "../services/query/endpoints/equipment";
import giftBoxApi from "../services/query/endpoints/giftBox";
import { removeEmptyProperties } from "../utils/common";
import BadgeItem from "./BadgeItemCollection";
import CharacterItem from "./CharacterItem";
import NoItemsComponent from "./commons/NoItemsComponent";
import EquipmentItem from "./EquipmentItem";
import GiftBoxItem from "./GiftBoxItem";

export const MyCollection = () => {
  const [getCharacterList, { isFetching }] = characterApi.useLazyGetCharacterCollectionQuery();
  const [getEquipmentList, { isFetching: isFetchingEquipment }] =
    equipmentApi.useLazyGetEquipmentCollectionQuery();
  const [getBadgeList, { isFetching: isFetchingBadge }] = badgeApi.useLazyGetBadgeCollectionQuery();
  const [getGiftBoxList] = giftBoxApi.useLazyGetGiftBoxListQuery();

  const listRef = useRef<HTMLDivElement>(null);
  const { lang } = useContext(AppContext).state;

  const dispatch = useAppDispatch();
  const { filters, totalPage, collectionList } = useAppSelector((state) => state.collection);
  const { timeStampAction } = useAppSelector((state) => state.nft);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  const handleClickNftItem = useCallback(() => {
    localStorage.removeItem(PREVIOUS_PAGE_KEY);
    localStorage.setItem(BACK_TO_MY_COLLECTION, "true");
  }, []);

  const renderNftItem = useCallback(
    (item: TCollectionCharacters) => {
      switch (filters.type) {
        case "characters":
          if (!item.character) return;
          return (
            <div className="lg:px-5 flex justify-center" onClick={handleClickNftItem}>
              <CharacterItem
                image={item.thumbnailUrl}
                title={item.id.toString()}
                link={`${ROUTER.MY_CHARACTER}/${item.id}?tab=my-collection`}
                earningAmount={item.character.averageEarning}
                earningToken={item.character.tokenTypeEarning}
                level={item.character.level}
                className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
                onSale={item.status === "on_sale"}
                inClaimRequest={item.status === "claim"}
                rarity={item.character.rarity}
                groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
              />
            </div>
          );
        case "equipment":
          if (!item.equipment) return;
          return (
            <div className="lg:px-5 flex justify-center">
              <EquipmentItem
                image={item.thumbnailUrl}
                title={item.id.toString()}
                link={`${ROUTER.MY_EQUIPMENT}/${item.id}?tab=my-collection`}
                bonusAmount={item.equipment.bonus}
                level={item.equipment.level}
                bonusAttribute={item.equipment.itemType}
                className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
                onSale={item.status === "on_sale"}
                using={item.status === "be_used"}
                inClaimRequest={item.status === "claim"}
                characterNFT={
                  item.equipment.character?.nft?.id ? String(item.equipment.character.nft.id) : ""
                }
                groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
              />
            </div>
          );

        case "badge":
          if (!item.badgesConfig) return;
          return (
            <div className="lg:px-5 flex justify-center">
              <BadgeItem
                image={item.badgesConfig.thumbnailUrl}
                title={item.nft?.badges ? item.nft.badges.name : item.badgesConfig.name}
                link={item?.nft?.id ? `${ROUTER.MY_BADGE}/${item.nft.id}?tab=my-collection` : ""}
                idItem={item.id}
                className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
                nft={item.nft}
                badgesConfig={item.badgesConfig}
                status={item.status}
                priceAmount={item.amount}
                inClaimRequest={item.nft?.status === "claim"}
                groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
              />
            </div>
          );

        case "gift-box":
          return (
            <div className="lg:px-5 flex justify-center">
              <GiftBoxItem className="lg:mt-10 lg:max-w-[300px]" giftBoxData={item.giftBox} />
            </div>
          );

        default:
          break;
      }
    },
    [filters.type, handleClickNftItem],
  );

  useEffect(() => {
    const onScroll = () => {
      if (!filters.page) return;
      if (!(filters.page < totalPage)) return;
      if (isFetching || isFetchingBadge || isFetchingEquipment) return;
      if (isBottom(listRef) && filters.page < totalPage) {
        dispatch(collectionActions.setCollectionFilters({ page: filters.page + 1 }));
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => {
      document.removeEventListener("scroll", onScroll);
    };
  }, [
    dispatch,
    filters.page,
    isBottom,
    isFetching,
    isFetchingBadge,
    isFetchingEquipment,
    totalPage,
  ]);

  useEffect(() => {
    switch (filters.type) {
      case "characters":
        getCharacterList(
          removeEmptyProperties({
            limit: filters.limit,
            page: filters.page,
            keyword: filters.keyword,
          }),
        );
        break;
      case "gift-box":
        getGiftBoxList(undefined);
        break;

      case "badge":
        getBadgeList(
          removeEmptyProperties({
            limit: filters.limit,
            page: filters.page,
            keyword: filters.keyword,
            type: filters.badgeType,
          }),
        );
        break;

      case "equipment":
        getEquipmentList(
          removeEmptyProperties({
            limit: filters.limit,
            page: filters.page,
            keyword: filters.keyword,
            statusInUse: filters.statusInUse,
          }),
        );
        break;

      default:
        break;
    }
  }, [
    dispatch,
    filters,
    getBadgeList,
    getGiftBoxList,
    getEquipmentList,
    getCharacterList,
    timeStampAction,
  ]);

  useEffect(() => {
    localStorage.removeItem(PREVIOUS_PAGE_KEY);
    localStorage.removeItem(BACK_TO_MY_COLLECTION);

    return () => {
      dispatch(collectionActions.resetCollectionState());
      dispatch(collectionActions.setCollectionFilters({ page: 1 }));
    };
  }, [dispatch]);

  return (
    <div className={classNames("lg:h-full")}>
      {collectionList.length > 0 && (
        <div
          className="px-6 lg:px-0 py-4 lg:py-0 lg:-mt-8 grid grid-cols-[repeat(auto-fill,minmax(300px,5fr))] -mx-5 gap-4 lg:gap-y-4"
          ref={listRef}
        >
          {collectionList.map((item, index) =>
            // <div key={index} className="lg:px-5 flex justify-center">
            //     {renderNftItem(item)}
            // </div>
            renderNftItem(item),
          )}
        </div>
      )}
      {!isFetching && !isFetchingBadge && !isFetchingEquipment && collectionList.length === 0 && (
        <div className="mt-[140px] lg:mt-[150px] h-full">
          <NoItemsComponent
            description={
              filters.keyword ? `${lang["profile/no-items-found"]}` : `${lang["common/no-items"]}`
            }
          />
        </div>
      )}
      {(isFetching || isFetchingEquipment || isFetchingBadge) && (
        <div className="flex flex-col flex-grow justify-center items-center h-full mt-10 lg:mt-0">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      )}
    </div>
  );
};
