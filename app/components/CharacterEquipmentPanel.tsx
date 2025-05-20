import cn from "classnames";
import Image from "next/image";
import { useCallback, useContext, useEffect } from "react";
import { TEquipmentSlot } from "../classes/Character";
import DeleteIcon from "../components/icons/DeleteIcon";
import EditIcon from "../components/icons/EditIcon";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import characterApi from "../services/query/endpoints/character";
import { getBonusAttribute } from "../utils/common";

interface Props {
  item: TEquipmentSlot;
  className?: string;
}

const CharacterEquipmentPanel = ({ className, item }: Props) => {
  const dispatch = useAppDispatch();
  const { characterDetail, characterSlotStatus } = useAppSelector((state) => state.character);
  const { nft, character } = characterDetail;
  const [getSlotStatus] = characterApi.useLazyGetCharacterSlotStatusQuery();
  const { lang } = useContext(AppContext).state;

  const handleOpenSelectEquipmentModal = useCallback(
    (itemType: string) => {
      if (nft?.status === "level_up" || nft?.status === "claim") return;
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/select-equipment",
          propsState: {
            itemType,
            nftCharacterId: nft?.id,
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
          },
        }),
      );
    },
    [dispatch, nft?.id, nft?.status],
  );

  const getEquipment = useCallback(
    (itemType: string) => {
      return character?.equipments.find((equipment) => equipment.itemType === itemType);
    },
    [character?.equipments],
  );

  useEffect(() => {
    if (!nft?.id) return;
    getSlotStatus(nft?.id);
  }, [getSlotStatus, nft?.id]);

  return (
    <>
      {nft?.status !== "on_sale" ? (
        <>
          {characterSlotStatus[item.slotKey] ? (
            <div
              className={cn(
                "text-h10 w-[95px] h-[85px] rounded-t-xl",
                "flex flex-col items-center justify-between relative group overflow-hidden",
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
                      "absolute top-0 left-0 right-0 bottom-0 bg-[#D72E33]/80 rounded-xl z-10",
                      "transition-all translate-y-[85px] group-hover:translate-y-0",
                      "flex justify-center items-center gap-x-6",
                    )}
                  >
                    <div
                      className="w-5 h-5"
                      onClick={() => handleOpenSelectEquipmentModal(item.itemType)}
                    >
                      <EditIcon />
                    </div>
                    <div
                      className="w-5 h-5"
                      onClick={() =>
                        handleOpenRemoveEquipmentModal(getEquipment(item.itemType)?.nft.id)
                      }
                    >
                      <DeleteIcon />
                    </div>
                  </div>
                )}
              <div
                className={cn(
                  "w-[75px] h-[75px] bg-cover bg-center rounded-xl flex justify-center items-center",
                  item.backgroundColor,
                )}
                style={{
                  backgroundImage: `url(${getEquipment(item.itemType)?.nft?.imageUrl || ""})`,
                }}
              >
                {!getEquipment(item.itemType)?.nft?.imageUrl && (
                  <div>
                    <Image
                      src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/icon-white-plus.png`}
                      alt=""
                      width={20}
                      height={20}
                    />
                  </div>
                )}
              </div>
              {getEquipment(item.itemType) ? (
                <div className={cn("mt-1 flex flex-row", `text-[${item.textColor}] text-[12px]`)}>
                  <div>{getBonusAttribute(getEquipment(item.itemType)?.itemType as string)}</div>
                  &nbsp;
                  <div>+{getEquipment(item.itemType)?.bonus}</div>
                </div>
              ) : (
                <></>
              )}

              {!getEquipment(item.itemType) ? (
                <div className={cn("mt-1", `text-[${item.textColor}]`)}>{item.category}</div>
              ) : (
                <></>
              )}
            </div>
          ) : (
            <div
              className={cn(
                "text-h10 w-[95px] h-[85px] rounded-xl px-[10px]",
                "flex flex-col items-center justify-between cursor-not-allowed",
              )}
            >
              <div className="w-full h-full bg-[#f1f1f1] dark:bg-white/5 rounded-lg flex justify-center items-center py-3">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/locking.png`}
                  alt=""
                  width={40}
                  height={35}
                />
              </div>
              <div className="mt-1 font-semibold text-black/40 dark:text-white/40">
                {lang["comp/locked"]}
              </div>
            </div>
          )}
        </>
      ) : (
        <></>
      )}
    </>
  );
};

export default CharacterEquipmentPanel;
