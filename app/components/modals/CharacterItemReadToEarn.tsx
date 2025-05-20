import cn from "classnames";
import Image from "next/image";
import React, { useCallback, useContext, useMemo } from "react";
import { TCharacterCollection } from "../../classes/Character";
import { EnumRarity } from "../../classes/Marketplace";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import CheckBox from "../bases/CheckBox";
import Panel from "../commons/Panel";
import Rarity from "../commons/Rarity";

type Props = {
  image?: string;
  memory: number;
  luck: number;
  focus: number;
  endurance: number;
  level: number;
  characterID: number;
  nftID?: number;
  isCheck: boolean;
  userStamina: string;
  className?: string;
  handleChecked?: (id: number) => void;
  groupClassName?: {
    imageClassName?: string;
  };
  rarity?: EnumRarity | string;
  character: TCharacterCollection;
};

const CharacterReadToEarnItem: React.FC<Props> = ({
  image,
  memory,
  luck,
  focus,
  endurance,
  characterID,
  nftID,
  level,
  className,
  isCheck,
  userStamina,
  handleChecked,
  groupClassName,
  rarity,
  character,
}) => {
  const dispatch = useAppDispatch();

  const { lang } = useContext(AppContext).state;

  const listEquipment = useMemo(() => {
    return [
      {
        text: "rte/memory",
        slotKey: character.unlock_hat_slot,
        value: character.memory,
      },
      {
        text: "rte/focus",
        slotKey: character.unlock_glass_slot,
        value: character.focus,
      },
      {
        text: "rte/endurance",
        slotKey: character.unlock_medicine_slot,
        value: character.endurance,
      },
      {
        text: "rte/luck",
        slotKey: character.unlock_ring_slot,
        value: character.luck,
      },
    ];
  }, [character]);

  const onClickItemHandler = useCallback(() => {
    handleChecked && characterID && handleChecked(characterID);
  }, [characterID, handleChecked]);

  const onClickedRefillButtonHandler = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-refill-stamina",
          propsState: {
            curStamina: userStamina,
          },
        }),
      );
    },
    [dispatch, userStamina],
  );

  return (
    <Panel
      className={cn(
        "w-[250px] lg:w-[269px] mr-[14px] mb-[14px] pb-8 lg:pb-[30px] cursor-pointer",
        isCheck ? "border-[3px] border-red-500" : "",
        className,
      )}
      onClick={onClickItemHandler}
    >
      <div
        className={cn(
          "bg-cover bg-no-repeat bg-center rounded-t-xl h-[244px] max-h-item-thumbnail-h w-full relative",
          groupClassName?.imageClassName,
        )}
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute top-4 left-5 flex flex-row items-center">
          <div className="bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
            {`Lvl ${level}`}
          </div>
        </div>
        <div className="absolute top-4 right-5">
          <CheckBox
            checked={isCheck}
            onClick={onClickItemHandler}
            groupClassName={{ checkClassName: "bg-red-500" }}
          />
        </div>
      </div>
      <div className="px-5">
        <div className="text-h7 mt-5 text-black dark:text-white font-semibold">
          {/* #{title} */}
        </div>
        <div className="flex justify-between">
          <div className="text-lg text-black font-semibold dark:text-white">#{nftID}</div>
          <Rarity type={rarity || ""} />
        </div>
        <div className="flex flex-col justify-between mt-[15px] gap-[5px]">
          {listEquipment.map((equipment, index: number) => (
            <div key={index} className="flex justify-between items-center">
              <p className="text-sm text-black/50 dark:text-[#FFFFFF80]">{lang[equipment.text]}</p>
              <div className="text-sm font-semibold flex items-center dark:text-white gap-[10px]">
                <div className="flex">
                  {+equipment.value -
                    Number(
                      character.equipments?.find((ele) => +ele.itemType === index)?.bonus || 0,
                    )}
                  {character.equipments &&
                    character.equipments.length > 0 &&
                    character.equipments.find((ele) => +ele.itemType === index) && (
                      <div>{`(+${
                        character.equipments.find((ele) => +ele.itemType === index)?.bonus
                      })`}</div>
                    )}
                </div>
                <>
                  {equipment.slotKey ? (
                    <Image
                      src={
                        character.equipments &&
                        character.equipments.length > 0 &&
                        character.equipments.find((ele) => +ele.itemType === index)
                          ? character.equipments.find((ele) => +ele.itemType === index)?.nft
                              ?.imageUrl || ""
                          : `${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/equipment-empty.svg`
                      }
                      alt=""
                      width={36}
                      height={32}
                      className="rounded-[5px]"
                    />
                  ) : (
                    <div className="bg-[#f1f1f1] dark:bg-[#545454] w-[36px] h-[32px] flex justify-center items-center rounded-[5px]">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/locking.png`}
                        alt=""
                        width={20}
                        height={18}
                      />
                    </div>
                  )}
                </>
              </div>
            </div>
          ))}
        </div>
        {/* <div className="mt-[15px] flex gap-6 w-full items-center">
                    <div className="flex justify-between text-xs grow flex-wrap">
                        <p className="dark:text-white/50">{lang["rte/stamina"]}</p>
                        <p>
                            <span className="font-semibold dark:text-white">
                                {parseFloat(userStamina)}
                            </span>
                            <span className="font-semibold text-black/50 dark:text-white/50">
                                /100
                            </span>
                        </p>
                        <div className="h-[5px] rounded-3xl relative bg-gray-200 dark:bg-[#FFFFFF1A] w-full mt-1">
                            <div
                                className="absolute h-[5px] w-0 rounded-3xl bg-gradient-to-l from-[#E42D25] to-[#A52222] transition-[width] duration-500"
                                style={{
                                    width: `${formatWidth(parseFloat(userStamina), 100)}%`,
                                }}
                            ></div>
                        </div>
                    </div>
                    <div>
                        <Button
                            disabled={Number(userStamina) === 100}
                            size="xs"
                            className="outlined-gray dark:btn-primary dark:disabled:bg-[#595B5F] dark:disabled:text-[#FFFFFF33] dark:border-0 px-[6px] py-[4.5px] !leading-[16px] h-[25px]"
                            onClick={onClickedRefillButtonHandler}
                        >
                            {lang["rte/refill"]}
                        </Button>
                    </div>
                </div> */}
      </div>
    </Panel>
  );
};

export default CharacterReadToEarnItem;
