import classNames from "classnames";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import userApi from "../services/query/endpoints/user";
import { formatReadingTimeRequired, formatTimeCount, formatWidth } from "../utils/format";
import { CharacterStatisticDetailRow, TItem } from "./CharacterStatisticDetailRow";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";

import { useRouter } from "next/router";
import { EnumRarity } from "../classes/Marketplace";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { readToEarnActions } from "../features/readToEarn/readToEarnSlice";
import { MINTORENHANCE, PREVIOUS_PAGE_KEY } from "../features/route/routeSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import characterApi from "../services/query/endpoints/character";
import nftsApi from "../services/query/endpoints/nfts";
import { getTokenName } from "../utils/common";
import { isGreaterThan100, isSmallerThan0 } from "../utils/number";
import ReadToEarnSlider from "./ReadToEarnSlider";
import Rarity from "./commons/Rarity";
import LoadingIcon from "./icons/LoadingIcon";
import CoachMarkComponent from "./CoachMarkComponent";
import InfoIcon from "./icons/InfoIcon";
import ClickTooltip from "./bases/ClickTooltip";

type Props = {
  className?: string;
  onClickedToEnjoyAndEarnButton?: (
    e: React.MouseEvent<HTMLButtonElement>,
    type: "mobile" | "desktop",
  ) => void;
};

const ReadToEarnCharacter = ({ className, onClickedToEnjoyAndEarnButton }: Props) => {
  const dispatch = useAppDispatch();
  const { characterDetail, levelInformation, bLevelUp, bGetCharacter } = useAppSelector(
    (state) => state.character,
  );
  const mintState = useAppSelector((state) => state.mint);

  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const {
    indexImg,
    activeCharacterDetail,
    query,
    characterList,
    totalPage,
    earningProcess,
    listNftIdLevelUp,
  } = useAppSelector((state) => state.readToEarn);

  const [getCharacterList, { isFetching, isSuccess }] =
    characterApi.useLazyGetCharacterListReadToEarnQuery();
  const [getEarningProcess] = userApi.useLazyGetUserEarningProcessQuery();
  const [isMobile] = useWindowResizeMobile(1024);
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const [getSlotStatus] = characterApi.useLazyGetCharacterSlotStatusQuery();
  const [getPermission] = userApi.useLazyGetUserPermissionQuery();
  const [getMintable] = characterApi.useLazyGetCharacterMintableQuery();

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [finishLevelUpTime, setFinishLevelUpTime] = useState<number>(0);
  const permissionState = useAppSelector((state) => state.auth);
  const [isFirstLogin, setIsFirstLogin] = useState(false);
  const { character, nft, config } = characterDetail;

  const { lang } = useContext(AppContext).state;
  const router = useRouter();
  const [getCoachMarkDone] = characterApi.useLazyGetCoachmarkDoneQuery();

  const nftIdLevelUpEqualActiveId = useMemo(() => {
    return (
      listNftIdLevelUp.findIndex((ele: number) => ele === activeCharacterDetail?.nft?.id) !== -1
    );
  }, [activeCharacterDetail, listNftIdLevelUp]);

  const nftIdLevelUpEqualNftId = useMemo(() => {
    return listNftIdLevelUp.findIndex((ele: number) => ele === nft?.id) !== -1;
  }, [nft, listNftIdLevelUp]);

  const listStats = useMemo(() => {
    return [
      {
        label: lang["rte/memory"] as string,
        value: character?.memory,
        message: `${lang["rte/average-earning-rate"]}`,
        message2: `${isSmallerThan0(config?.averageEarning) || ""} ${
          getTokenName(config?.tokenTypeEarning) || ""
        }`,
        character: "M",
        color: "bg-[#F6EAEB] dark:bg-[#D29D9E]",
        textColor: "text-[#FF383E]",
        colorFill: "fill-[#FF383E]",
        slotKey: "unlock_hat_slot",
        itemType: "0",
        category: lang["sb/hat"] || "",
      },
      {
        label: lang["rte/focus"] as string,
        value: character?.focus,
        message: `${lang["rte/reading-time-required"]}`,
        message2: `${formatReadingTimeRequired(
          (isSmallerThan0(config?.readingTimeRequired) as number) || 0,
        )}`,
        character: "F",
        color: "bg-[#EEEBF4] dark:bg-[#BAAADC]",
        textColor: "text-[#9F72FF]",
        colorFill: "fill-[#9F72FF]",
        slotKey: "unlock_glass_slot",
        itemType: "1",
        category: lang["sb/glasses"] || "",
      },
      {
        label: lang["rte/endurance"] as string,
        value: character?.endurance,
        message: `${lang["rte/stamina-decay-rate"]}`,
        message2: `${isGreaterThan100(isSmallerThan0(config?.staminaDecayRate)) || 0}%`,
        character: "E",
        color: "bg-[#F5F0E2] dark:bg-[#EADFC3]",
        textColor: "text-[#FFB800]",
        colorFill: "fill-[#FFB800]",
        slotKey: "unlock_medicine_slot",
        itemType: "2",
        category: lang["sb/medicine"] || "",
      },
      {
        label: lang["rte/luck"] as string,
        value: character?.luck,
        message: `${lang["rte/gift-box-drop-chance"]}`,
        message2: `${isGreaterThan100(isSmallerThan0(config?.giftBoxDropChance)) || 0}%`,
        character: "L",
        color: "bg-[#E9F3F0] dark:bg-[#ADD7C8]",
        textColor: "text-[#25D395]",
        colorFill: "fill-[#25D395]",
        slotKey: "unlock_ring_slot",
        itemType: "3",
        category: lang["sb/ring"] || "",
      },
    ];
  }, [character, config, lang]);

  const nextLevel = useMemo(() => {
    if (character && character?.level < levelInformation.maxLevel) {
      return levelInformation.levels.find((item) => item.level === character.level + 1);
    } else return null;
  }, [character, levelInformation]);

  const onClickedRightIconHandler = useCallback(() => {
    if (!totalPage || !query.page) return;
    if (!(indexImg === characterList.length - 1)) {
      dispatch(readToEarnActions.increaseIndexImg());
    }
  }, [characterList.length, dispatch, indexImg, query.page, totalPage]);
  const onClickedLeftIconHandler = useCallback(() => {
    if (indexImg === 0) return;
    dispatch(readToEarnActions.decreaseIndexImg());
  }, [dispatch, indexImg]);

  const onClickedCharacterListButtonHandler = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      e.stopPropagation();
      dispatch(readToEarnActions.setCharacterID(activeCharacterDetail?.id as number));
      dispatch(modalSliceActions.addToQueue({ type: "popup/character-list-readToEarn" }));
    },
    [activeCharacterDetail?.id, dispatch],
  );

  const handleOpenLevelUpCharacterModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/levelup-character",
        propsState: nextLevel,
      }),
    );
  }, [dispatch, nextLevel]);

  const handleGetDataCharacter = useCallback(() => {
    getCharacter({
      nftId: activeCharacterDetail?.nft?.id as number,
      type: "collection",
    });
    const args = {
      page: query.page,
      limit: query.limit,
    };
    getCharacterList({ ...args });
  }, [activeCharacterDetail, getCharacter, getCharacterList, query]);

  const handleBtnLevelUp = useCallback(() => {
    if (!character?.finishLevelUpAt) return;
    const expired = Number(character?.finishLevelUpAt) - Date.now();
    if (expired < 0 && nft?.status === "none" && nftIdLevelUpEqualActiveId) {
      setFinishLevelUpTime(0);
      const arrId = [...listNftIdLevelUp];
      const index = listNftIdLevelUp.findIndex(
        (ele: number) => ele === activeCharacterDetail?.nft?.id,
      );
      arrId.splice(index, 1);
      dispatch(readToEarnActions.setListNftIdLevelUp([...arrId]));
      handleGetDataCharacter();
      return;
    }
  }, [
    character,
    handleGetDataCharacter,
    nft,
    nftIdLevelUpEqualActiveId,
    activeCharacterDetail,
    dispatch,
    listNftIdLevelUp,
  ]);

  const handleRedirect = useCallback(
    (url: string, isMintOrEnhance = false) => {
      localStorage.setItem(PREVIOUS_PAGE_KEY, ROUTER.MY_CHARACTERS);
      if (isMintOrEnhance) {
        localStorage.setItem(MINTORENHANCE, "true");
      }
      router.push(url);
    },
    [router],
  );

  const handleCloseCoachMark = useCallback(() => {
    setIsFirstLogin(false);
  }, []);

  const handleRenderMessageTooltip = useCallback((type: string) => {
    switch (type) {
      case "earning":
        return (
          <div className="flex flex-col gap-[20px] text-[15px] leading-[19.5px] p-[20px]">
            <div className="flex flex-col">
              <div className="font-[700]">Earning</div>
              <div className="font-[400]">Daily Earning Limit by Character</div>
            </div>
            <div className="flex flex-col">
              <div className="font-[700]">Level Up</div>
              <div className="font-[400]">
                {
                  "The feature to increase a Character’s Stats Leveling up increases the daily earning cap. When leveling up, character’s equipment slots unlock."
                }
              </div>
            </div>
            <div className="flex flex-col">
              <div className="font-[700]">To Toomics:</div>
              <div className="font-[400]">
                {"Connect with affiliated partners for ENE Missions through this button."}
              </div>
            </div>
            <div className="flex flex-col">
              <div className="font-[700]">Minting:</div>
              <div className="font-[400]">
                <ul className="list-disc list-inside ml-[10px]">
                  <li>A feature that allows you to merge two characters to create a new one</li>
                  <li>Minting becomes available starting from Level 10</li>
                </ul>
              </div>
            </div>
            <div>
              <span className="font-[700]">Enhance: &nbsp;</span>
              <span className="font-[400]">
                A feature that merges five characters with the same rarity into one higher rarity
                character by burning the originals.
              </span>
            </div>
            <div className="text-[#EE312F] cursor-pointer font-bold text-right got-it">GOT IT</div>
          </div>
        );
      case "stats":
        return (
          <div className="flex flex-col gap-[20px] text-[15px] leading-[19.5px] p-[20px]">
            <div>
              <span className="font-[700]">Memory:&nbsp;</span>
              <span className="font-[400]">
                When the stat is increased, the amount of EP increases.
              </span>
            </div>
            <div>
              <span className="font-[700]">Focus:&nbsp;</span>
              <span className="font-[400]">
                When the stat is increased, mission time for ENE is reduced.
              </span>
            </div>
            <div>
              <span className="font-[700]">Endurance:&nbsp;</span>
              <span className="font-[400]">
                When the stat is increased, the rate of stamina decreasing is lowered.
              </span>
            </div>
            <div>
              <span className="font-[700]">Luck:&nbsp;</span>
              <span className="font-[400]">
                When the stat is increased, it increases the probability of receiving a gift box.
              </span>
            </div>
            <div>
              Each equipment slot will be unlocked one by one as you level up your Character.
            </div>
            <div className="text-[#EE312F] cursor-pointer font-bold text-right got-it">GOT IT</div>
          </div>
        );
    }
  }, []);

  useEffect(() => {
    const args = {
      page: query.page,
      limit: query.limit,
    };

    getCharacterList({ ...args });
  }, [getCharacterList, query.limit, query.page]);

  useEffect(() => {
    if (characterList.length === 0 || !activeCharacterDetail) return;

    getEarningProcess(activeCharacterDetail.id);
  }, [activeCharacterDetail, characterList, getEarningProcess]);

  useEffect(() => {
    dispatch(readToEarnActions.setFetchingStatusCharacterList(isFetching));
  }, [dispatch, isFetching]);

  useEffect(() => {
    if (!totalPage || !query.page) return;
    if (query.page < totalPage && indexImg === characterList.length - 1) {
      dispatch(readToEarnActions.increasePage());
    }
  }, [dispatch, indexImg, query.page, totalPage, characterList.length]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(readToEarnActions.setActiveCharacterDetail());
    }
  }, [dispatch, isSuccess]);

  useEffect(() => {
    dispatch(readToEarnActions.setActiveCharacterDetail());
  }, [characterList, dispatch]);

  useEffect(() => {
    getCharacter({
      nftId: activeCharacterDetail?.nft?.id as number,
      type: "collection",
    });
  }, [getCharacter, activeCharacterDetail]);

  useEffect(() => {
    if (!nft?.id) return;
    getSlotStatus(nft?.id);
  }, [getSlotStatus, nft?.id]);

  useEffect(() => {
    if (!character?.finishLevelUpAt) return;
    const intervalTime = setInterval(() => {
      const expired = Number(character?.finishLevelUpAt) - Date.now();
      if ((expired < 0 && expired > -1000) || (expired < 0 && nft?.status === "level_up")) {
        setIsProcessing(true);
        setFinishLevelUpTime(0);
        clearInterval(intervalTime);
        return;
      } else if (expired > 0) {
        setFinishLevelUpTime(expired / 1000);
      } else if (
        listNftIdLevelUp.length > 0 &&
        expired < 0 &&
        nft?.status === "none" &&
        nftIdLevelUpEqualActiveId &&
        bLevelUp === "fulfilled" &&
        bGetCharacter === "fulfilled"
      ) {
        handleBtnLevelUp();
      } else return;
    }, 1000);

    return () => {
      clearInterval(intervalTime);
    };
  }, [
    character?.finishLevelUpAt,
    dispatch,
    nextLevel?.level,
    nft?.status,
    character,
    nft,
    handleBtnLevelUp,
    listNftIdLevelUp.length,
    nftIdLevelUpEqualActiveId,
    bLevelUp,
    bGetCharacter,
  ]);

  useEffect(() => {
    if (!isProcessing) return;

    const interval = setInterval(() => {
      handleGetDataCharacter();
    }, 10000);

    if (
      isProcessing &&
      nft?.status !== "level_up" &&
      nftIdLevelUpEqualNftId &&
      nftIdLevelUpEqualActiveId
    ) {
      setIsProcessing(false);
      clearInterval(interval);
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Level up Successful.",
          description: `Your character ${activeCharacterDetail?.nft?.id} has been upgraded to level ${character?.level}`,
          type: "success",
        }),
      );
      handleGetDataCharacter();
    }

    return () => {
      clearInterval(interval);
    };
  }, [
    dispatch,
    getCharacter,
    isProcessing,
    character?.level,
    nft?.id,
    nft?.status,
    getCharacterList,
    query,
    activeCharacterDetail,
    listNftIdLevelUp,
    nftIdLevelUpEqualActiveId,
    nftIdLevelUpEqualNftId,
    handleGetDataCharacter,
  ]);

  useEffect(() => {
    getPermission({});
  }, [getPermission]);

  useEffect(() => {
    if (userProfile?.email && Number(character?.id)) {
      getMintable(Number(character?.id));
    }
  }, [character?.id, getMintable, mintState.mintable, userProfile?.email]);

  useEffect(() => {
    if (nft && nft.status === "level_up") {
      dispatch(readToEarnActions.setListNftIdLevelUp([...listNftIdLevelUp, nft?.id || -1]));
    }
  }, [nft, dispatch]);

  useEffect(() => {
    if (userProfile && !userProfile.isCoachMaks) {
      setIsFirstLogin(true);
      getCoachMarkDone(undefined);
    }
  }, [userProfile]);

  return (
    <Panel
      isShadow={false}
      className={classNames("w-full shrink-1 overflow-hidden lg:w-[1200px]", className)}
    >
      {isFirstLogin && <CoachMarkComponent handleCloseCoachMark={handleCloseCoachMark} />}
      <div className="flex flex-col lg:flex-row gap-0 lg:gap-[40px] px-0 lg:px-[40px] lg:py-[30px]">
        {isMobile && (
          <div className="flex justify-between px-[20px] py-[15px]">
            <div className="text-[18px] dark:text-white font-[600] leading-[25px]">
              {lang["rte/read-to-earn-character"]}
            </div>
            <div className="flex gap-[5px]">
              {characterList.length > 1 && (
                <div
                  className="flex gap-[5px] cursor-pointer items-center"
                  onClick={onClickedCharacterListButtonHandler}
                >
                  {/* <BulletListIcon className="h-6 w-6 dark:fill-white" /> */}
                  <Button className="border-[1px] w-full border-black/20 dark:border-[#4E5156] dark:text-[#898989] text-[#555555] !py-[8px] !px-[14px] text-[14px] !leading-[18px] font-[600] !rounded-[8px]">
                    {lang["rte/character-list"]}
                  </Button>
                </div>
              )}

              <Button
                onClick={() =>
                  handleRedirect(
                    `/my-profile/character/${activeCharacterDetail?.nft?.id}?tab=my-collection`,
                  )
                }
                className="bg-transparent border-[1px] w-full border-black/20 text-[#555555] dark:border-[#4E5156] dark:text-[#898989] !py-[8px] !px-[14px] text-[14px] !leading-[18px] !rounded-[8px]"
              >
                {lang["enjoy-and-earn/view-details"]}
              </Button>
            </div>
          </div>
        )}
        <div className="flex-1 flex flex-col items-center lg:w-[50%]">
          {!isMobile && (
            <img
              alt=""
              src={characterList[indexImg].nft?.imageUrl}
              // layout="fill"
              className="w-full h-[90vw] max-h-[494px] max-w-[540px] lg:max-h-[494px] rounded-[15px]"
            />
          )}

          <div className="lg:mt-[10px] mb-[25px] lg:mb-[40px] flex justify-center">
            {characterList.length > 0 && (
              <ReadToEarnSlider
                characterList={characterList}
                indexImg={indexImg}
                onClickedLeftIconHandler={onClickedLeftIconHandler}
                onClickedRightIconHandler={onClickedRightIconHandler}
                activeCharacterDetail={activeCharacterDetail}
              />
            )}
          </div>
          {!isMobile && (
            <Button
              onClick={(e) => {
                onClickedToEnjoyAndEarnButton && onClickedToEnjoyAndEarnButton(e, "desktop");
              }}
              disabled={nftIdLevelUpEqualActiveId && (isProcessing || !!finishLevelUpTime)}
              className="btn-primary w-full text-[16px] !leading-[22px] font-[600] py-[11px] rounded-[10px] dark:disabled:bg-[#E6E6E6] dark:disabled:text-[#555555] dark:disabled:opacity-[0.5]"
            >
              Go to Webtoon
            </Button>
          )}
        </div>
        <div className="flex-1">
          <div className="flex lg:justify-between px-[20px] lg:px-0">
            <div className="flex w-full lg:w-fit gap-[20px] items-center justify-between lg:justify-around">
              <div className="text-[20px] leading-[20px] lg:text-[30px] lg:leading-[30px] font-semibold text-black lg:text-black dark:text-[#FFFFFFE5]">
                {`#${activeCharacterDetail?.nft?.id}`}
              </div>
              <div className="flex gap-[5px]">
                <div
                  className={classNames(
                    "rounded-[999px] py-[9.5px] px-[20px] text-[14px] leading-[14px] w-fit dark:bg-[#FFFFFF1A] dark:text-white",
                    "bg-[#0000000F] lg:bg-[#0000000F] text-black font-bold flex items-center",
                  )}
                >
                  Lvl {character?.level}
                </div>

                <Rarity
                  customTextInside="!text-[14px] !leading-[14px]"
                  customClass="!px-[15px] !py-[5px] flex items-center"
                  type={character?.rarity || ""}
                  bigIcon={true}
                />
              </div>
            </div>
            <div className="flex gap-[5px]">
              {characterList.length > 1 && !isMobile && (
                <div
                  className="flex gap-[5px] cursor-pointer items-center"
                  onClick={onClickedCharacterListButtonHandler}
                >
                  {/* <BulletListIcon className="h-6 w-6 dark:fill-white" /> */}
                  <Button className="border-[1px] w-full border-black/20 dark:border-[#4E5156] dark:text-[#898989] text-[#555555] !py-[8px] !px-[14px] text-[14px] !leading-[18px] font-[600] rounded-[8px] !p-0">
                    {lang["rte/character-list"]}
                  </Button>
                </div>
              )}
              {!isMobile && (
                <Button
                  onClick={() =>
                    handleRedirect(
                      `/my-profile/character/${activeCharacterDetail?.nft?.id}?tab=my-collection`,
                    )
                  }
                  className="bg-transparent border-[1px] w-full border-black/20 dark:border-[#4E5156] dark:text-[#898989] text-[#555555] !py-[8px] !px-[14px] text-[14px] !leading-[18px] !rounded-[8px]"
                >
                  {lang["enjoy-and-earn/view-details"]}
                </Button>
              )}
            </div>
          </div>
          <div className="px-[21px] mt-[30px] lg:px-0 flex flex-col gap-[15px] lg:gap-[30px]">
            <div className="flex flex-row gap-3 justify-between rounded-[15px]">
              <div className="w-4/5 lg:w-full">
                <div className="flex flex-row justify-between items-center text-h9">
                  <div className="text-black dark:text-white text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] font-[600]">
                    {lang["rte/earning"]}{" "}
                    <ClickTooltip
                      className="text-[12px] w-[335px] tooltip-box overflow-y-auto text-start right-[50px]"
                      message={handleRenderMessageTooltip("earning")}
                      positionY="left"
                      positionX="bottom"
                    >
                      <div className="bg-[#00000080] dark:bg-white/50 w-[17px] h-[17px] cursor-pointer rounded-[999px] flex justify-center items-center">
                        <InfoIcon className="fill-white w-[5px] h-[11px]" />
                      </div>
                    </ClickTooltip>
                  </div>
                  <div className="flex flex-row items-center text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] text-black/30 dark:text-white gap-3">
                    <div>
                      <span className="text-black font-semibold dark:text-white">
                        {parseFloat(earningProcess.totalEarning.toString())}
                      </span>
                      <span className="dark:text-white/40 font-semibold">
                        /{parseFloat(earningProcess.maxEarningPerDay.toString())}
                        &nbsp;
                        {getTokenName(earningProcess.tokenType)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[5px] lg:h-[10px] rounded-3xl relative mt-[10px]">
                  <div
                    className="absolute h-[5px] lg:h-[10px] rounded-3xl bg-gradient-to-l from-[#E42D25] to-[#A52222] w-0 max-w-full transition-[width] duration-500"
                    style={{
                      width: `${formatWidth(
                        parseFloat(earningProcess.totalEarning.toString()),
                        parseFloat(earningProcess.maxEarningPerDay.toString()),
                      )}%`,
                    }}
                  />
                </div>
              </div>
              {/* {!isMobile && ( */}
              <>
                {finishLevelUpTime && nftIdLevelUpEqualActiveId ? (
                  // <Tooltip
                  //     message={
                  //         finishLevelUpTime
                  //             ? formatTimeCount(finishLevelUpTime)
                  //             : "00:00:00"
                  //     }
                  // >
                  <Button
                    disabled
                    className="w-1/5 btn-primary bg-transparent border-[2px] min-w-[90px] gap-[5px] lg:max-w-[90px] !h-[34px] border-[#f00e0e] lg:border-0 text-[#f00e0e] !py-[5px] !px-[14px] text-[12px] !leading-[12px] !rounded-[6px] lg:btn-primary lg:text-white lg:!py-[5px] lg:!px-[14px] lg:text-[12px] lg:!leading-[16px] lg:h-full lg:!rounded-[6px] disabled:!bg-[#F9E0E1] disabled:border-0 disabled:!opacity-1"
                  >
                    <LoadingIcon className="fill-[#E42D25] w-[12px] h-[12px] animate-spin" />
                    <div className="text-[12px] leading-[12px] text-[#E42D25]">
                      {finishLevelUpTime ? formatTimeCount(finishLevelUpTime, true) : "00:00"}
                    </div>
                  </Button>
                ) : (
                  // </Tooltip>
                  <Button
                    onClick={handleOpenLevelUpCharacterModal}
                    className={classNames(
                      "w-1/5 btn-primary bg-transparent border-[2px] border-[#f00e0e] lg:border-0 text-[#f00e0e] !py-[5px] !px-[14px] text-[12px] !leading-[12px] !rounded-[6px] lg:btn-primary lg:text-white lg:!py-[5px] lg:h-[34px] lg:!px-[14px] lg:text-[12px] lg:!leading-[16px] lg:!rounded-[6px] disabled:border-0 dark:disabled:bg-[#E6E6E6] dark:disabled:text-[#555555] disabled:text-white",
                      nextLevel
                        ? "disabled:!bg-[#F9E0E1] disabled:!opacity-1 dark:disabled:!opacity-1 disabled:!text-[#E42D25]"
                        : "dark:disabled:opacity-[0.5]",
                    )}
                    disabled={
                      nft?.status === "claim" ||
                      config?.tokenTypeEarning === "1" ||
                      !nextLevel ||
                      nft?.status === "withdraw" ||
                      permissionState.authPermission?.levelUpCharacter === false ||
                      (isProcessing && nftIdLevelUpEqualActiveId)
                    }
                  >
                    {isProcessing && nftIdLevelUpEqualActiveId
                      ? lang["comp/processing"]
                      : lang["rte/level-up"]}
                  </Button>
                )}
              </>
              {/* )} */}
              {/* {isMobile && (
                                <Link
                                    href={`/my-profile/character/${activeCharacterDetail?.nft?.id}?tab=my-collection`}
                                >
                                    <Button className="w-1/5 btn-primary bg-transparent border-[2px] border-[#f00e0e] text-[#f00e0e] !py-[5px] !px-[14px] text-[12px] !leading-[12px] !rounded-[6px]">
                                        {lang["rte/level-up"]}
                                    </Button>
                                </Link>
                            )} */}
            </div>
            {isMobile && (
              <Button
                onClick={(e) => {
                  if (!isFirstLogin) {
                    onClickedToEnjoyAndEarnButton && onClickedToEnjoyAndEarnButton(e, "desktop");
                  }
                }}
                disabled={nftIdLevelUpEqualActiveId && (isProcessing || !!finishLevelUpTime)}
                className={classNames(
                  "btn-primary w-full text-[16px] !leading-[22px] font-[600] py-[11px] rounded-[10px] mt-[15px] dark:disabled:bg-[#E6E6E6] dark:disabled:text-[#555555] dark:disabled:opacity-[0.5]",
                  isFirstLogin && "z-[60] hover:bg-[#E42D25]",
                )}
              >
                Go to Webtoon
              </Button>
            )}
            <div className="flex flex-col lg:flex-row gap-[15px] lg:gap-[10px] w-full">
              {/* <Link
                                href={`/my-profile/character/${activeCharacterDetail?.nft?.id}/mint`}
                            > */}
              <Button
                disabled={
                  nft?.status === "claim" ||
                  nft?.status === "level_up" ||
                  character?.mintCount === character?.totalCount ||
                  nft?.status === "withdraw" ||
                  !permissionState.authPermission?.minting ||
                  !mintState.mintable ||
                  (nftIdLevelUpEqualActiveId && (isProcessing || !!finishLevelUpTime))
                }
                onClick={() =>
                  handleRedirect(
                    `/my-profile/character/${activeCharacterDetail?.nft?.id}/mint`,
                    true,
                  )
                }
                className="btn contained-secondary flex w-full h-[40px] lg:h-fit justify-center py-[10px] rounded-[6px] text-[16px] leading-[22px] lg:text-[14px] lg:leading-[14px] text-[#E42D25] font-[500] capitalize"
              >
                {isMobile ? (
                  <>
                    {lang["button/mint"]}&nbsp;
                    <div>{`(${activeCharacterDetail?.mintCount} / ${activeCharacterDetail?.totalCount})`}</div>
                  </>
                ) : (
                  <>
                    {lang["modal/mint-count"]}&nbsp;:&nbsp;
                    <div>{`${activeCharacterDetail?.mintCount} / ${activeCharacterDetail?.totalCount}`}</div>
                  </>
                )}
              </Button>
              {/* </Link> */}
              {/* <Link
                                href={`/my-profile/character/${activeCharacterDetail?.nft?.id}/enhance`}
                            > */}
              <Button
                disabled={
                  (nftIdLevelUpEqualActiveId && (isProcessing || !!finishLevelUpTime)) ||
                  nft?.status === "claim" ||
                  nft?.status === "level_up" ||
                  character?.rarity === EnumRarity.legendary ||
                  nft?.status === "withdraw"
                }
                onClick={() =>
                  handleRedirect(
                    `/my-profile/character/${activeCharacterDetail?.nft?.id}/enhance`,
                    true,
                  )
                }
                className="btn contained-secondary h-[40px] lg:h-fit flex w-full justify-center py-[10px] rounded-[6px] text-[16px] leading-[22px] lg:text-[14px] lg:leading-[14px] text-[#E42D25] font-[500] mb-[10px] lg:mb-0"
              >
                {lang["button/enhance"]}
              </Button>
              {/* </Link> */}
            </div>

            <div className="mb-[25px] lg:mb-0">
              <div className="flex justify-between">
                <div className="text-h7 font-semibold mb-3 dark:text-white">
                  {lang["rte/stats"]}
                </div>
                <ClickTooltip
                  className="text-[12px] w-[335px] tooltip-box overflow-y-auto text-start"
                  message={handleRenderMessageTooltip("stats")}
                  positionY="right"
                  positionX="bottom"
                >
                  <div className="flex justify-center items-center gap-[5px]">
                    <div className="bg-[#00000080] dark:bg-white/50 w-[17px] h-[17px] cursor-pointer rounded-[999px] flex justify-center items-center">
                      <InfoIcon className="fill-white w-[5px] h-[11px]" />
                    </div>
                    <div className="text-[14px] text-black/50 dark:text-[#FFFFFF80] font-[500] leading-[14px]">
                      {lang["enjoy-and-earn/tip"]}
                    </div>
                  </div>
                </ClickTooltip>
              </div>
              <div className="grid grid-cols-1 gap-[10px]">
                {listStats.map((item) => (
                  <CharacterStatisticDetailRow key={item.label} item={item as TItem} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default ReadToEarnCharacter;
