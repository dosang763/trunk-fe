import { default as classNames, default as cn } from "classnames";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { TCollectionCharacters } from "../classes/User";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { equipmentUpgradeActions } from "../features/equipmentUpgrade/equipmentUpgradeSlice";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import equipmentApi from "../services/query/endpoints/equipment";
import nftsApi from "../services/query/endpoints/nfts";
import { getTokenName, removeEmptyProperties } from "../utils/common";
import { Button } from "./bases/Button";
import NoItemsComponent from "./commons/NoItemsComponent";
import EquipmentUpgradeItem from "./EquipmentUpgradeItem";
import ArrowBackWhiteIcon from "./icons/ArrowBackWhiteIcon";
import { DisableUpgradeIcon } from "./icons/DisableUpgradeIcon";
import { UpgradeIcon } from "./icons/UpgradeIcon";

type Props = {
  className?: string;
};

const UpgradeEquipmentPage = ({ className }: Props) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const nftState = useAppSelector((state) => state.nft);

  const {
    firstEquipmentID,
    firstEquipmentItem,
    equipments,
    filtersEquipmentList: filters,
    equipmentList,
    newEquipment,
    upgradeFee,
  } = useAppSelector((state) => state.equipmentUpgrade);
  const { id } = router.query;

  const [getEquipmentList, { isFetching: isFetchingEquipment }] =
    equipmentApi.useLazyGetEquipmentUpgradeQuery();

  const [getEquipment, getEquipmentResult] = nftsApi.useLazyGetOneEquipmentQuery();
  const [getUpgradeFee] = equipmentApi.useLazyGetEquipmentUpgradeFeeQuery();
  const listRef = useRef<HTMLDivElement>(null);

  const { equipmentDetail } = useAppSelector((state) => state.equipment);
  const { nft } = equipmentDetail;

  const [isUpgrading, setIsUpgrading] = useState<boolean>(false);

  const handleAddEquipmentItem = useCallback(
    (item: TCollectionCharacters) => {
      if (!firstEquipmentID) {
        router.push(`${ROUTER.MY_EQUIPMENT}/${item.id}/upgrade`);
        return;
      }
      if (equipments.length === 2) return;
      dispatch(equipmentUpgradeActions.setEquipmentsSlot(item));
    },
    [dispatch, equipments.length, router, firstEquipmentID],
  );

  const handleOnBackBtnClicked = useCallback(() => {
    if (!firstEquipmentID) {
      router.push(`${ROUTER.MY_COLLECTION}`);
      dispatch(equipmentUpgradeActions.setClearNewEquipment());
      return;
    }
    if (newEquipment) {
      router.push(`${ROUTER.MY_COLLECTION}`);
      dispatch(equipmentUpgradeActions.setClearNewEquipment());
      return;
    } else {
      router.push(`${ROUTER.MY_EQUIPMENT}/${nft?.id}`);
      return;
    }
  }, [dispatch, nft?.id, router, newEquipment, firstEquipmentID]);

  const hanldeDeleteFirstEquipment = useCallback(() => {
    if (firstEquipmentItem) {
      router.push(`${ROUTER.EMPTY_UPGRADE_EQUIPMENT}`);
    }
  }, [firstEquipmentItem, router]);

  const handleUnSelectEquipmentSlot = useCallback(
    (items: TCollectionCharacters) => {
      if (items) {
        dispatch(equipmentUpgradeActions.setUnSelectEquipmentSlot(items.id));
      } else return;
    },
    [dispatch],
  );

  const handleOpenUpgradeModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/upgrade-equipment",
        propsState: {
          onConfirmHandler: () => setIsUpgrading(true),
          onCloseHandler: () => {
            setIsUpgrading(false);
            router.push(`${ROUTER.EMPTY_UPGRADE_EQUIPMENT}`);
          },
        },
      }),
    );
  }, [dispatch, router]);

  const renderNftItem = useCallback((item: TCollectionCharacters, index: number) => {
    if (!item.equipment) return;
    return (
      <EquipmentUpgradeItem
        image={item.imageUrl}
        title={item.id.toString()}
        bonusAmount={item.equipment.bonus}
        level={item.equipment.level}
        bonusAttribute={item.equipment.itemType}
        className="mt-10 max-w-[335px] sm:max-w-[265px]"
        id={`equipment-item-${index}`}
        groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
      />
    );
  }, []);

  const equipmentListFiltered = useMemo(() => {
    return equipmentList.filter((item) => {
      if (item.id === Number(id)) return false;
      if (
        firstEquipmentItem.equipment?.itemType &&
        item.equipment?.level !== firstEquipmentItem.equipment?.level
      )
        return false;
      if (
        firstEquipmentItem.equipment?.itemType &&
        item.equipment?.itemType !== firstEquipmentItem.equipment?.itemType
      )
        return false;
      if (equipments.filter((equip) => equip.id === item.id).length > 0) return false;
      if (item.equipment?.level === nftState.equipmentMaxLevel) return false;
      return true;
    });
  }, [
    equipmentList,
    equipments,
    firstEquipmentItem.equipment?.itemType,
    firstEquipmentItem.equipment?.level,
    id,
    nftState.equipmentMaxLevel,
  ]);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    return ref.current.getBoundingClientRect().bottom <= window.innerHeight - 30;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!filters.page) return;
      if (!filters.totalPage) return;
      if (!(filters.page < filters.totalPage)) return;
      if (isFetchingEquipment) return;
      if (isBottom(listRef)) {
        dispatch(equipmentUpgradeActions.handleFilterEquipmentList({ page: filters.page + 1 }));
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [dispatch, filters.page, filters.totalPage, isBottom, isFetchingEquipment]);

  useEffect(() => {
    if (!id) return;
    if (equipmentListFiltered.length) return;

    dispatch(equipmentUpgradeActions.handlePlusPageFilter());
  }, [dispatch, equipmentListFiltered.length, id, equipmentList.length]);

  useEffect(() => {
    const args = removeEmptyProperties({
      page: filters.page,
      limit: filters.limit,
    });
    getEquipmentList(args);
  }, [filters.page, filters.limit, getEquipmentList]);

  useEffect(() => {
    dispatch(equipmentUpgradeActions.setFirstEquipmentId(id as string));
  }, [dispatch, id]);

  useEffect(() => {
    if (!firstEquipmentID || isUpgrading) return;
    getEquipment(firstEquipmentID);
  }, [firstEquipmentID, getEquipment, nftState.timeStampAction, isUpgrading]);

  useEffect(() => {
    if (!firstEquipmentItem.equipment?.itemType) return;
    if (!firstEquipmentItem.equipment?.level) return;
    getUpgradeFee({
      itemType: String(firstEquipmentItem.equipment?.itemType),
      level: Number(firstEquipmentItem.equipment?.level),
    });
  }, [
    firstEquipmentItem.equipment?.itemType,
    firstEquipmentItem.equipment?.level,
    getUpgradeFee,
    equipments,
  ]);

  useEffect(() => {
    return () => {
      dispatch(equipmentUpgradeActions.setDefaultUpgradeEquipment());
      dispatch(equipmentUpgradeActions.setClearEquipmentList());
    };
  }, [dispatch]);

  const renderBackButton = useCallback(() => {
    return (
      <div
        className="flex 3xl:pl-[150px] mb-7 cursor-pointer select-none"
        onClick={handleOnBackBtnClicked}
      >
        <ArrowBackWhiteIcon className="w-[26px] h-[26px] mt-9" />
        <span className="text-h7 font-semibold text-white mt-8">
          {lang["modal/upgrade-equipment"]}
        </span>
      </div>
    );
  }, [handleOnBackBtnClicked, lang]);

  const renderUpgradeEquipmentArea = useCallback(() => {
    return (
      <React.Fragment>
        <div className="flex justify-start 3xl:justify-center gap-8 mb-10 w-full overflow-x-auto overflow-y-hidden px-6 3xl:px-0 scrollbar-thin">
          <div
            className={cn(
              "relative flex justify-center shrink-0 grow-0",
              "bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px] bg-cover bg-center",
              "w-character-container-w lg:h-[358px]",
            )}
          >
            <div className="absolute w-equipment-card-w ">
              {firstEquipmentItem.equipment?.id ? (
                <div className="w-full h-full" onClick={hanldeDeleteFirstEquipment}>
                  <EquipmentUpgradeItem
                    className="h-[345px] mt-[6px]"
                    image={firstEquipmentItem.nft?.imageUrl}
                    level={firstEquipmentItem.equipment.level}
                    title={String(firstEquipmentItem.nft?.id)}
                    bonusAmount={firstEquipmentItem.equipment?.bonus}
                    bonusAttribute={firstEquipmentItem.equipment?.itemType}
                  />
                </div>
              ) : (
                <div className="absolute w-[263px] mt-[6px] h-[345px] bg-[#988E7E] rounded-xl flex justify-center items-center">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/add-card.svg`}
                    alt=""
                    width="65px"
                    height="65px"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="w-[35px] grow-0 shrink-0 flex items-center justify-center">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/graft-character.svg`}
              alt=""
              width="35px"
              height="35px"
            />
          </div>

          {[...equipments, ...Array(2)].slice(0, 2).map((equipmentItem, equipmentIndex) => {
            return (
              <>
                {equipmentIndex !== 0 && (
                  <div className="w-[35px] grow-0 shrink-0 flex items-center justify-center">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/graft-character.svg`}
                      alt=""
                      width="35px"
                      height="35px"
                    />
                  </div>
                )}
                <div
                  key={equipmentIndex}
                  onClick={() => handleUnSelectEquipmentSlot(equipmentItem)}
                  className={cn(
                    "relative flex justify-center items-center shrink-0 grow-0",
                    "bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px]",
                    "w-[275px] lg:h-[358px]",
                  )}
                >
                  {equipmentItem ? (
                    <EquipmentUpgradeItem
                      image={equipmentItem.imageUrl}
                      level={equipmentItem.equipment.level}
                      title={equipmentItem.id}
                      bonusAmount={equipmentItem.equipment?.bonus}
                      bonusAttribute={equipmentItem.equipment?.itemType}
                      className="w-[263px]"
                    />
                  ) : (
                    <div className="absolute w-[263px] h-[345px] bg-[#988E7E] rounded-xl flex justify-center items-center">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/add-card.svg`}
                        alt=""
                        width="65px"
                        height="65px"
                      />
                    </div>
                  )}
                </div>
              </>
            );
          })}

          <div className="flex justify-center items-center w-[40px] grow-0 shrink-0">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/right-arrow.png`}
              alt=""
              width="40px"
              height="40px"
            />
          </div>

          <div
            className={cn(
              "grow-0 shrink-0 relative flex justify-center items-center",
              "bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px] overflow-visible",
              "w-[275px] h-[358px]",
            )}
          >
            <div className="absolute w-equipment-card-w h-[345px] bg-[#988E7E] rounded-xl flex justify-center items-center z-10">
              <div className="absolute">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/question-card.svg`}
                  alt=""
                  width="65px"
                  height="65px"
                />
              </div>
            </div>
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.4] animate-pulse"
              style={{
                backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/light-effect.svg')`,
              }}
            ></div>
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.4] animate-pulse"
              style={{
                backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/spark-effect.svg')`,
              }}
            ></div>
          </div>
        </div>

        {firstEquipmentID && equipments.length === 2 ? (
          <div className="flex justify-center mb-9 items-center">
            <Button
              onClick={handleOpenUpgradeModal}
              className="contained-primary w-full lg:w-equipment-card-w"
            >
              <UpgradeIcon />
              <div className="ml-2 text-white text-h8">
                {lang["button/upgrade"]} (
                {`${upgradeFee.upgradeCost} ${getTokenName(upgradeFee.costToken)}`})
              </div>
            </Button>
          </div>
        ) : (
          <div className="flex justify-center mb-9 items-center">
            <Button
              className="bg-[#E6E6E6] w-full lg:w-equipment-card-w cursor-not-allowed"
              disabled
            >
              <DisableUpgradeIcon />
              <div className="ml-2 text-[#555555]/50 text-h8">{lang["button/upgrade"]}</div>
            </Button>
          </div>
        )}
      </React.Fragment>
    );
  }, [
    equipments,
    firstEquipmentID,
    firstEquipmentItem.equipment?.bonus,
    firstEquipmentItem.equipment?.id,
    firstEquipmentItem.equipment?.itemType,
    firstEquipmentItem.equipment?.level,
    firstEquipmentItem.nft?.id,
    firstEquipmentItem.nft?.imageUrl,
    handleOpenUpgradeModal,
    handleUnSelectEquipmentSlot,
    hanldeDeleteFirstEquipment,
    lang,
    upgradeFee.costToken,
    upgradeFee.upgradeCost,
  ]);

  const renderYourCharacterPanel = useCallback(() => {
    return (
      <div className={cn("py-12 px-6 lg:px-36 bg-[#F8F8F8] dark:bg-[#0f0f0f]", className)}>
        <div className="text-h6 font-semibold dark:text-white">{lang["comp/your-equipment"]}</div>
        <div className={classNames("h-full")}>
          {equipmentListFiltered.length > 0 && !isUpgrading && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(303px,5fr))] lg:mx-5"
              ref={listRef}
            >
              {equipmentListFiltered.map((item, index) => (
                <div
                  onClick={() => handleAddEquipmentItem(item)}
                  key={index}
                  className="flex justify-center lg:px-5"
                >
                  {renderNftItem(item, index)}
                </div>
              ))}
            </div>
          )}
          {!getEquipmentResult.isFetching && equipmentListFiltered.length === 0 && !isUpgrading && (
            <NoItemsComponent
              classNameImage="w-[100px] lg:w-[150px] mt-[30px]"
              description={
                filters.keyword
                  ? `${lang["profile/no-items-found"]}`
                  : `${lang["comp/no-equip-same-lv"]}`
              }
            />
          )}
          {(isFetchingEquipment || isUpgrading) && (
            <div className="flex flex-col flex-grow justify-center items-center lg:h-full">
              <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
            </div>
          )}
        </div>
      </div>
    );
  }, [
    className,
    equipmentListFiltered,
    filters.keyword,
    getEquipmentResult.isFetching,
    handleAddEquipmentItem,
    isFetchingEquipment,
    lang,
    renderNftItem,
    isUpgrading,
  ]);

  return (
    <>
      <Head>
        <title>{lang["comp/upgrade-equip"]} - TOO3</title>
      </Head>
      <div className="flex flex-col bg-[#59544D] dark:bg-dark-01 3xl:height-[520px] px-6 3xl:px-0">
        {renderBackButton()}
        {renderUpgradeEquipmentArea()}
      </div>
      {renderYourCharacterPanel()}
    </>
  );
};

export default UpgradeEquipmentPage;
