import { default as cn } from "classnames";
import { useRouter } from "next/router";
import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ETimeType, TIME_TYPE, TLevel } from "../../classes/nft";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { TCharacterAttribute } from "../../features/marketplace/characterSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { readToEarnActions } from "../../features/readToEarn/readToEarnSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import characterApi from "../../services/query/endpoints/character";
import nftsApi from "../../services/query/endpoints/nfts";
import userApi from "../../services/query/endpoints/user";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import MinusIcon from "../icons/MinusIcon";
import MinusIconDisabled from "../icons/MinusIconDisabled";
import PlusIcon from "../icons/PlusIcon";
import PlusIconDisabled from "../icons/PlusIconDisabled";
import Protector from "../layouts/Protector";

export interface ILevelUpCharacterModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TLevel;
}

type TAttribute = {
  label: string;
  key: keyof TCharacterAttribute;
};

export default function LevelUpCharacterModal({
  container,
  onCloseHandler,
  propsState: { rtCost, gtCost, levelingTime, levelingTimeType },
}: ILevelUpCharacterModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const { characterDetail, upgradePoint, levelInformation } = useAppSelector(
    (state) => state.character,
  );
  const { listNftIdLevelUp, query } = useAppSelector((state) => state.readToEarn);
  const { nft, character } = characterDetail;
  const { myProfile } = useAppSelector((state) => state.profile);
  const { userProfile } = myProfile;
  const [getAvailableUpgradePoint] = characterApi.useLazyGetAvailableUpgradePointQuery();
  const [setLevelUpCharacter, { isSuccess, isError }] =
    characterApi.useSetCharacterLevelUpMutation();
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const { lang } = useContext(AppContext).state;
  const [getCharacterList] = characterApi.useLazyGetCharacterListReadToEarnQuery();
  const [getCharacterMaxLevel, { isSuccess: isSuccessGetMaxLevel }] =
    characterApi.useLazyGetCharacterMaxLevelQuery();

  const [availablePoint, setAvailablePoint] = useState<number>(upgradePoint);
  const [characterAttribute, setCharacterAttribute] = useState<TCharacterAttribute>({
    memory: 0,
    focus: 0,
    endurance: 0,
    luck: 0,
  });

  const nextLevel = useMemo(() => {
    if (character && character?.level < levelInformation.maxLevel) {
      return levelInformation.levels.find((item) => item.level === character.level + 1);
    } else return null;
  }, [character, levelInformation]);

  const router = useRouter();

  const attributes: Array<TAttribute> = useMemo(
    () => [
      {
        label: lang["modal/memory"] || "",
        key: "memory",
      },
      {
        label: lang["modal/focus"] || "",
        key: "focus",
      },
      {
        label: lang["modal/endurance"] || "",
        key: "endurance",
      },
      {
        label: lang["modal/luck"] || "",
        key: "luck",
      },
    ],
    [lang],
  );

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleIncreasePoint = useCallback(
    (attribute: keyof TCharacterAttribute) => {
      if (availablePoint > 0) {
        setAvailablePoint((prev) => prev - 1);
        setCharacterAttribute({
          ...characterAttribute,
          [attribute]: characterAttribute[attribute] + 1,
        });
      }
    },
    [characterAttribute, availablePoint],
  );

  const handleDecreasePoint = useCallback(
    (attribute: keyof TCharacterAttribute) => {
      if (characterAttribute[attribute] !== 0) {
        setAvailablePoint((prev) => prev + 1);
        setCharacterAttribute({
          ...characterAttribute,
          [attribute]: characterAttribute[attribute] - 1,
        });
      }
    },
    [characterAttribute],
  );

  const handleLevelUpCharacter = useCallback(() => {
    if (character?.id) {
      dispatch(readToEarnActions.setListNftIdLevelUp([...listNftIdLevelUp, nft?.id || -1]));
      setLevelUpCharacter({
        id: character.id,
        body: characterAttribute,
      });
      getCharacterMaxLevel(undefined);
    }
  }, [
    characterAttribute,
    character,
    setLevelUpCharacter,
    dispatch,
    nft,
    listNftIdLevelUp,
    getCharacterMaxLevel,
  ]);

  const handleGetDataForMyCharacters = useCallback(() => {
    if (router.pathname === ROUTER.MY_CHARACTERS) {
      const args = {
        page: query.page,
        limit: query.limit,
      };
      getCharacterList({ ...args });
    }
  }, [router, getCharacterList, query.limit, query.page]);

  const renderErrorMessage = useCallback(() => {
    if (
      Number(userProfile?.RTAvailable) < Number(rtCost) &&
      Number(userProfile?.GTAvailable) < Number(gtCost)
    ) {
      return "Insufficient Balance to level up";
    } else if (
      Number(userProfile?.RTAvailable) < Number(rtCost) &&
      Number(userProfile?.GTAvailable) >= Number(gtCost)
    ) {
      return "Insufficient EP to level up";
    } else if (
      Number(userProfile?.GTAvailable) < Number(gtCost) &&
      Number(userProfile?.RTAvailable) >= Number(rtCost)
    ) {
      return "Insufficient FLKZ to level up \n Please swap EP to FLKZ";
    } else {
      return "";
    }
  }, [gtCost, rtCost, userProfile?.GTAvailable, userProfile?.RTAvailable]);

  useEffect(() => {
    setAvailablePoint(upgradePoint);
  }, [upgradePoint]);

  useEffect(() => {
    if (!nft?.id) return;
    getAvailableUpgradePoint(nft.id);
  }, [getAvailableUpgradePoint, nft?.id]);

  useEffect(() => {
    if (isSuccess && isSuccessGetMaxLevel) {
      dispatch(modalSliceActions.shiftFromQueue());
      getCharacter({
        nftId: nft?.id as number,
        type: "collection",
      });
      handleGetDataForMyCharacters();
      getUserProfile(undefined);
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Confirm Successful.",
          description: `You need to wait ${nextLevel?.levelingTime} ${
            nextLevel?.levelingTimeType === ETimeType.MINUTE ? TIME_TYPE.MINUTES : TIME_TYPE.SECOND
          } for finishing level up process.`,
          type: "success",
        }),
      );
    }
  }, [
    dispatch,
    getCharacter,
    getUserProfile,
    isSuccess,
    levelingTime,
    nft?.id,
    levelingTimeType,
    isSuccessGetMaxLevel,
    nextLevel,
  ]);

  useEffect(() => {
    if (isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [dispatch, isError]);

  return (
    <Protector>
      <Modal
        onCloseHandler={onCloseHandler}
        bCloseBtn={false}
        container={container}
        className="w-[345px] h-fit max-h-[100vh] lg:w-[700px] bg-[#F8F8F8] p-[25px] lg:p-[50px]"
      >
        <div className="w-full">
          <div className="text-center text-h4 font-semibold dark:text-white">
            {lang["modal/level-up"]}
          </div>
          <div className="mt-[15px] lg:mt-9 text-base w-full">
            <div className="flex flex-col items-center lg:flex-row gap-[15px] lg:gap-[35px]">
              <div
                className={cn(
                  "relative bg-cover bg-center bg-no-repeat rounded-xl",
                  renderErrorMessage() ? "w-[220px] h-[198px]" : "w-[140px] h-[126px]",
                  "lg:w-character-square lg:h-character-square",
                )}
                style={{ backgroundImage: `url(${nft?.imageUrl})` }}
              >
                <div className="hidden lg:block absolute top-4 left-5 bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
                  {`Lvl ${character?.level ? character?.level + 1 : 0}`}
                </div>
              </div>
              <div className="w-full lg:w-auto flex-1">
                <div className="flex justify-between items-center">
                  <div className="text-[18px] lg:text-[16px] font-semibold dark:text-white">
                    {lang["modal/upgrade-points"]}:
                  </div>
                  <div className="w-[132px] h-[35px] flex items-center justify-center bg-[#F9E0E1] rounded-lg text-[#EE312F] text-[20px] font-semibold">
                    {availablePoint}
                  </div>
                </div>
                <div
                  className={cn(
                    "flex flex-col gap-[8px] lg:gap-4 mt-[15px] lg:mt-5",
                    renderErrorMessage() ? "!hidden lg:!flex" : "",
                  )}
                >
                  {attributes.map((item, index) => (
                    <div className="flex justify-between items-center" key={index}>
                      <div className="text-[18px] leading-[16px] font-[500] lg:text-h7 text-black/50 lg:font-normal dark:text-gray-6">
                        {`${item.label}(${character && character[item.key]})`}
                      </div>
                      <div
                        className={cn(
                          "w-[132px] h-[40px] py-2 px-5 grid grid-cols-3 bg-white rounded-lg",
                          renderErrorMessage() ? "opacity-[30%]" : "",
                        )}
                      >
                        <Button
                          className={cn(
                            "relative",
                            renderErrorMessage() || characterAttribute[item.key] === 0
                              ? "cursor-not-allowed"
                              : "cursor-pointer",
                          )}
                          onClick={() => handleDecreasePoint(item.key)}
                          disabled={renderErrorMessage() !== "" ? true : false}
                        >
                          {characterAttribute[item.key] === 0 || renderErrorMessage() !== "" ? (
                            <MinusIconDisabled
                              className={cn(
                                "w-5 h-5 absolute cursor-not-allowed top-[6px] left-[2px]",
                              )}
                            />
                          ) : (
                            <MinusIcon
                              className={cn("w-5 h-5 absolute cursor-pointer top-[13px] left-1")}
                            />
                          )}
                        </Button>
                        <div className="text-h7 text-black font-semibold text-center">
                          {characterAttribute[item.key]}
                        </div>
                        <Button
                          className={cn(
                            "relative",
                            renderErrorMessage() || availablePoint <= 0
                              ? "cursor-not-allowed"
                              : "cursor-pointer",
                          )}
                          onClick={() => handleIncreasePoint(item.key)}
                          disabled={renderErrorMessage() !== "" ? true : false}
                        >
                          {availablePoint > 0 && renderErrorMessage() === "" ? (
                            <PlusIcon
                              className={cn("w-5 h-5 absolute cursor-pointer top-2 right-0")}
                            />
                          ) : (
                            <PlusIconDisabled
                              className={cn(
                                "w-5 h-5 absolute cursor-not-allowed top-[5px] right-[3px]",
                              )}
                            />
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:hidden">
              <div className="flex lg:hidden items-center justify-center mt-[8px] py-[8px] rounded-[5px] bg-[#00000008] dark:bg-[#FFFFFF08]">
                <div className="flex items-center text-h10 dark:text-gray-6">
                  <div className="text-[14px] leading-[14px] text-[#00000080] dark:text-[#FFFFFF80]">
                    {lang["card/price"]}:
                  </div>
                  <div className="text-h9 dark:text-white font-semibold ml-2">
                    {Number(rtCost || 0)} EP & {Number(gtCost || 0)} FLKZ
                  </div>
                </div>
              </div>
              <div>
                {userProfile && (
                  <div className="text-[#D72E33] my-[30px] text-center font-[700] text-[16px] leading-[21px] whitespace-pre-wrap">
                    {renderErrorMessage()}
                  </div>
                )}
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-center justify-between mt-3">
              <div className="flex text-[16px] leading-[16px] dark:text-gray-6 bg-[#00000008] dark:bg-[#FFFFFF08] w-full justify-center p-[10px] rounded-[5px]">
                {lang["card/price"]}:
                <div className="text-[16px] leading-[16px] dark:text-white font-semibold ml-2">
                  {Number(rtCost || 0)} EP & {Number(gtCost || 0)} FLKZ
                </div>
              </div>
              {userProfile && (
                <div
                  className={cn(
                    "text-[#D72E33] font-[700] text-[16px] text-center whitespace-pre-wrap",
                    {
                      "mt-[30px] mb-[55px] leading-[21px]": renderErrorMessage() !== "",
                      "my-[15px]": renderErrorMessage() === "",
                    },
                  )}
                >
                  {renderErrorMessage()}
                </div>
              )}
            </div>
            {Number(userProfile?.GTAvailable) < Number(gtCost) &&
              Number(userProfile?.RTAvailable) >= Number(rtCost) && (
                <Button
                  className="contained-secondary w-full h-10 dark:border-[#4E5156]"
                  onClick={() => router.push(ROUTER.SWAP)}
                >
                  {lang["button/swap"]}
                </Button>
              )}
            <div className="mt-[10px] flex justify-center items-center gap-4 w-full">
              <Button
                className="outlined-gray w-1/2 h-10 dark:border-[#4E5156]"
                onClick={handleOnClickCancelButton}
              >
                {lang["button/cancel"]}
              </Button>
              <Button
                className="contained-primary w-1/2 h-10"
                disabled={
                  availablePoint > 0 ||
                  (userProfile &&
                    (Number(userProfile?.RTAvailable) < Number(rtCost) ||
                      Number(userProfile?.GTAvailable) < Number(gtCost)))
                }
                onClick={handleLevelUpCharacter}
              >
                {lang["button/confirm"]}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </Protector>
  );
}
