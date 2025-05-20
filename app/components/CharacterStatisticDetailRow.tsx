import classNames from "classnames";
import React, { useCallback, useContext } from "react";
import HexagonIcon from "./icons/HexagonIcon";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import cn from "classnames";
import Image from "next/image";
import AppContext from "../contexts/AppContext";
import EditIcon from "./icons/EditIcon";
import DeleteIcon from "./icons/DeleteIcon";
import { TSlotStatus } from "../classes/Character";
import { getBonusAttribute } from "../utils/common";
import { modalSliceActions } from "../features/modal/modal";

export type TItem = {
  label: string;
  value: number | undefined;
  message: string;
  color: string;
  textColor: string;
  character: string;
  colorFill: string;
  message2: string;
  category: string;
  itemType: string;
  slotKey: keyof TSlotStatus;
};
interface Props {
  item: TItem;
}

export const CharacterStatisticDetailRow = ({ item }: Props) => {
  const [isMobile] = useWindowResizeMobile(1024);
  // const { activeCharacterDetail } = useAppSelector((state) => state.readToEarn);
  const { characterDetail, characterSlotStatus } = useAppSelector((state) => state.character);
  const { nft, character } = characterDetail;

  const { lang } = useContext(AppContext).state;

  const dispatch = useAppDispatch();

  const getEquipment = useCallback(
    (itemType: string) => {
      return character?.equipments?.find((equipment) => equipment.itemType === itemType);
    },
    [character],
  );

  const handleOpenSelectEquipmentModal = useCallback(
    (itemType: string) => {
      if (nft?.status === "level_up" || nft?.status === "claim") return;
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/select-equipment",
          propsState: {
            itemType,
            nftCharacterId: nft?.id,
            inMyCharactersPage: true,
          },
        }),
      );
    },
    [dispatch, nft?.id, nft?.status],
  );

  const handleOpenRemoveEquipmentModal = useCallback(
    (equipmentId?: number) => {
      if (nft?.status === "level_up" || nft?.status === "claim") return;
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/remove-equipment",
          propsState: {
            nftCharacterId: nft?.id,
            nftEquipmentId: equipmentId,
            inMyCharactersPage: true,
          },
        }),
      );
    },
    [dispatch, nft?.id, nft?.status],
  );

  return (
    <div className="w-full flex justify-between relative items-center border-2 border-[#00000026] dark:border-[#FFFFFF26] rounded-[10px] pl-[20px] lg:pl-[30px] pr-[15px] lg:pr-[20px] py-[10px]">
      <div className="flex-col gap-[16px]">
        <div className="flex items-center">
          <div className="w-[25px] h-[23px] relative">
            <HexagonIcon className={item.colorFill} />
            <div className="text-white left-[50%] top-[50%] translate-y-[-50%] text-[12px] font-[900] translate-x-[-50%] absolute">
              {item.character}
            </div>
          </div>
          <div className="px-3 text-[18px] leading-[18px] font-[600] lg:text-h6 lg:font-bold">
            <span className={classNames(item.textColor)}>{item.value}</span>
            <span className="text-black dark:text-white"> {item.label}</span>
          </div>
        </div>
        {!isMobile ? (
          <div>
            <div className="flex items-center">
              <div className="text-black/70 dark:text-white/70 text-[14px] leading-[14px]">
                {item.message}
              </div>
              &nbsp;
              <div className={classNames("text-[16px] font-[600] leading-[18px]", item.textColor)}>
                {item.message2}
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-[5px] mt-[10px]">
            {/* <div className="px-3 text-h6 font-bold w-3/5">
                            <span className={classNames(item.textColor)}>{item.value}</span>
                            <span className="text-black dark:text-white ml-[5px]">
                                {" "}
                                {item.label}
                            </span>
                        </div> */}
            <div className="text-black/70 dark:text-white/70 text-[14px] leading-[14px]">
              {item.message}
            </div>
            <div className={classNames("text-[16px] font-[600] leading-[18px]", item.textColor)}>
              {item.message2}
            </div>
          </div>
        )}
      </div>
      <div>
        {characterSlotStatus && characterSlotStatus[item.slotKey] ? (
          <div className="flex flex-col items-center gap-[5px]">
            <div
              className={cn(
                "text-h9 rounded-xl w-[75px] h-[67px]",
                "flex flex-col items-center justify-between group overflow-hidden",
                "bg-white dark:bg-[#0F0F0F] border border-black/10 dark:border-white/15",
                {
                  "cursor-pointer": !getEquipment(item.itemType),
                },
                {
                  "cursor-not-allowed": nft?.status === "level_up" || nft?.status === "claim",
                },
              )}
              onClick={() =>
                !getEquipment(item.itemType) && handleOpenSelectEquipmentModal(item.itemType)
              }
            >
              {getEquipment(item.itemType) &&
                nft?.status !== "level_up" &&
                nft?.status !== "claim" && (
                  <div
                    className={cn(
                      "absolute top-0 left-[100%] right-0 bottom-0 w-[116px] h-[105px] translate-x-[-100%] bg-[#D72E33]/80 rounded-tr-xl rounded-br-xl z-10",
                      "transition-all translate-y-[190px] hidden group-hover:flex group-hover:translate-y-0",
                      "flex justify-center items-center gap-x-6",
                    )}
                  >
                    <div
                      className="w-6 h-6"
                      onClick={() => handleOpenSelectEquipmentModal(item.itemType)}
                    >
                      <EditIcon />
                    </div>
                    <div
                      className="w-6 h-6"
                      onClick={() =>
                        handleOpenRemoveEquipmentModal(getEquipment(item.itemType)?.nft.id)
                      }
                    >
                      <DeleteIcon />
                    </div>
                  </div>
                )}
              <div
                className={classNames(
                  "w-[75px] h-[67px] bg-cover bg-center rounded-t-xl flex justify-center items-center",
                  item.color,
                )}
                style={{
                  backgroundImage: `url(${getEquipment(item.itemType)?.nft?.imageUrl || ""})`,
                }}
              >
                {!getEquipment(item.itemType)?.nft?.imageUrl && (
                  <>
                    <div className="block">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/icon-white-plus.png`}
                        alt=""
                        width={20}
                        height={20}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
            <div>
              {getEquipment(item.itemType) ? (
                <div className={cn("text-[12px] leading-[12px]", item.textColor)}>
                  {getBonusAttribute(getEquipment(item.itemType)?.itemType as string)} +
                  {getEquipment(item.itemType)?.bonus}
                </div>
              ) : (
                // <div className="font-semibold text-[#EE312F] pt-2">
                //     {lang["comp/chose-an-item"]}
                // </div>
                <div className={cn("text-[12px] leading-[12px]", item.textColor)}>
                  {item.category}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "text-h9 w-[75px] rounded-xl",
              "flex flex-col items-center justify-between cursor-not-allowed gap-[5px]",
            )}
          >
            <div className="w-full max-w-[75px] h-[67px] bg-[#f1f1f1] dark:bg-white/5 bg-center rounded-xl flex justify-center items-center">
              <Image
                src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/locking.png`}
                alt=""
                width={42}
                height={40}
              />
            </div>
            <div className="text-[12px] leading-[12px] font-[400] text-black/40 dark:text-white/40">
              {lang["comp/locked"]}
            </div>
          </div>
        )}
      </div>
    </div>

    // <div
    //     className={classNames(
    //         "flex flex-row items-center py-4",
    //         "lg:border-t lg:border-black/10",
    //         "border-t border-black/10"
    //     )}
    // >
    //     <div className="flex items-center justify-center w-icon-lg h-icon-lg rounded-xl bg-[#F0F0F0] dark:bg-[#2f2f2f]">
    //         <Image src={item.image} alt="" width="20px" height="20px" />
    //     </div>
    //     <div className="ml-3">
    //         <div className="text-h9 text-black/50 dark:text-white/50">{item.label}</div>
    //         <div className="mt-1 text-base text-black dark:text-white font-semibold">{item.value}</div>
    //     </div>
    // </div>
  );
};
