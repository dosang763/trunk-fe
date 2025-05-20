import { default as classNames, default as cn } from "classnames";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { AwaitBadgeResponse } from "../classes/Badge";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { nftActions } from "../features/marketplace/nftSlice";
import { modalSliceActions } from "../features/modal/modal";
import { collectionActions } from "../features/profile/collectionSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import useIsWindowVisible from "../hooks/useIsWindowVisible";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import badgeApi from "../services/query/endpoints/badge";
import giftBoxApi from "../services/query/endpoints/giftBox";
import r2eApi from "../services/query/endpoints/r2e";
import userApi from "../services/query/endpoints/user";
import { getBenefitType } from "../utils/common";
import { formatIntBalance, formatWidth } from "../utils/format";
import MyActivitiesPanel from "./MyActivitiesPanel";
import { Button } from "./bases/Button";
import ClickTooltip from "./bases/ClickTooltip";
import Panel from "./commons/Panel";
import ArrowSliderIcon from "./icons/ArrowSliderIcon";
import DeleteIcon from "./icons/DeleteIcon";
import EditIcon from "./icons/EditIcon";
import InfoIcon from "./icons/InfoIcon";

type Props = {
  className?: string;
};

const EarningProfile = ({ className }: Props) => {
  const { earningProfile, giftBoxList, userStamina } = useAppSelector((state) => state.readToEarn);
  const { activeCharacterDetail } = useAppSelector((state) => state.readToEarn);
  const [getStaminaUser] = userApi.useLazyGetUserStaminaQuery();
  const isWindowVisible = useIsWindowVisible();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { lang } = useContext(AppContext).state;

  const [getGiftBoxList] = giftBoxApi.useLazyGetGiftBoxListReadToEarnQuery();
  const [handleDisuseBadge, responseDisUseBadge] = badgeApi.useDisuseBadgeMutation();
  const [getProfile] = r2eApi.useLazyGetEarningProfileQuery();

  const [isMobile] = useWindowResizeMobile(1024);

  const { timeStampAction } = useAppSelector((state) => state.nft);
  const [openTradingHistoryPanel, setOpenTradingHistoryPanel] = useState(false);

  const onClickedViewBoxButtonHandler = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      e.stopPropagation();
      dispatch(collectionActions.setCollectionFilters({ type: "gift-box" }));
      router.push(ROUTER.MY_COLLECTION);
    },
    [dispatch, router],
  );

  const handleClickBadges = useCallback(() => {
    dispatch(collectionActions.resetCollectionState());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/my-badges",
      }),
    );
  }, [dispatch]);

  const handleClickGiftBox = useCallback(() => {
    if (giftBoxList.length > 0) {
      dispatch(collectionActions.resetCollectionState());
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/gift-box",
        }),
      );
    }
  }, [giftBoxList, dispatch]);

  const handleDisuseBadgeItem = useCallback(
    async (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      if (!earningProfile?.badgeUsing) return;
      const { id } = earningProfile.badgeUsing;
      if (!id) return;
      event.preventDefault();
      const data = await handleDisuseBadge(id);

      dispatch(collectionActions.resetCollectionState());
      dispatch(
        collectionActions.setCollectionFilters({
          page: 1,
        }),
      );
      dispatch(nftActions.setTimeStamp());

      if ((data as AwaitBadgeResponse)?.error?.data?.message) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "Something went wrong",
          }),
        );
      }
    },
    [dispatch, earningProfile, handleDisuseBadge],
  );

  useEffect(() => {
    if (responseDisUseBadge.isSuccess && earningProfile && earningProfile.badgeUsing) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `${earningProfile?.badgeUsing?.nft?.badges?.name} is not being used`,
        }),
      );
      getProfile(undefined);
    }
  }, [responseDisUseBadge.isSuccess, dispatch, earningProfile, getProfile]);

  useEffect(() => {
    getGiftBoxList(undefined);
  }, [getGiftBoxList, timeStampAction]);

  useEffect(() => {
    isWindowVisible && getStaminaUser(undefined);
  }, [getStaminaUser, isWindowVisible]);

  const renderBadgeInformation = useCallback(() => {
    // if (!earningProfile?.badgeUsing) return;
    return (
      <div className="flex justify-center desktop:justify-start">
        <div className="relative w-full h-[112px] lg:h-[139px]">
          <div className="bg-white dark:bg-transparent dark:border-[#FFFFFF26] border-[1px] border-[#00000026] rounded-[15px] flex flex-row items-center justify-between absolute top-0 left-0 right-0 bottom-0 py-[15px] lg:py-[16px] pl-[20px] lg:pl-[30px] pr-[15px] lg:pr-[20px]">
            {earningProfile && earningProfile.badgeUsing ? (
              <div>
                <div className="lg:font-[600] text-[14px] leading-[14px] lg:text-[16px] lg:leading-[16px] capitalize text-black dark:text-white">
                  badge used
                </div>
                <div className="mt-[20px] lg:mt-[15px] flex text-black dark:text-white whitespace-nowrap text-normal lg:text-[16px] xl:text-xl font-semibold ">
                  <div className="text-[#46B4F2]">
                    +{earningProfile.badgeUsing.nft.badges.benefitAmount}%&nbsp;{" "}
                  </div>

                  {getBenefitType(earningProfile.badgeUsing.nft.badges.benefitType)}
                </div>
                <div className="mt-[5px] lg:mt-[15px] flex gap-[5px] items-center lg:text-[14px] text-black/50 dark:text-white">
                  <div className="text-black/50 dark:text-white/50 text-[14px] leading-[14px]">
                    {earningProfile.badgeUsing.nft.badges.name}
                  </div>
                  <div className="bg-[#0000000F] dark:bg-white/10 px-[10px] py-[4.5px] rounded-[999px] text-[11px] font-[600] text-black dark:text-white leading-[11px]">
                    #{earningProfile.badgeUsing.nft.id}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="lg:font-[600] capitalize dark:text-white/90">
                  {lang["comp/badge"]}
                </div>
                <div className="leading-[24px] font-[600] text-black/50 mt-[3px] lg:mt-[10px] dark:text-white/90">
                  {lang["earning-profile-badge/title"]}
                </div>
                <div className="text-[12px] lg:text-[14px] leading-[16px] lg:leading-[21px] text-black/50 dark:text-white/50">
                  {lang["earning-profile-badge/description"]}
                </div>
              </div>
            )}
            <div
              className={classNames(
                "bg-[#DBEBF4] rounded-[10px] cursor-pointer",
                earningProfile && earningProfile.badgeUsing && "group",
              )}
            >
              {earningProfile?.badgeUsing?.nft.imageUrl ? (
                <div
                  className="w-[90px] h-[81px] lg:w-[116px] lg:h-[106px] rounded-[10px] bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${earningProfile.badgeUsing.nft.imageUrl})`,
                  }}
                ></div>
              ) : (
                <div
                  className="flex justify-center items-center w-[90px] h-[81px] lg:w-[116px] lg:h-[106px]"
                  onClick={handleClickBadges}
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/icon-white-plus.png`}
                    alt=""
                    width={32}
                    height={32}
                  />
                </div>
              )}
              <div
                className={cn(
                  "absolute top-0 left-[100%] right-0 bottom-0 w-[120px] h-[111px] lg:w-[156px] lg:h-[138px] translate-x-[-100%] bg-[#EE312F]/80 rounded-tr-xl rounded-br-xl z-10",
                  "transition-all hidden group-hover:flex group-hover:translate-y-0",
                  "flex justify-center items-center gap-x-6",
                )}
              >
                <div className="w-6 h-6" onClick={handleClickBadges}>
                  <EditIcon />
                </div>
                <div className="w-6 h-6" onClick={handleDisuseBadgeItem}>
                  <DeleteIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, [earningProfile, handleClickBadges, handleDisuseBadgeItem, lang]);

  const renderBadgeAndGiftBox = useCallback(() => {
    return (
      <div className="flex flex-col gap-[20px] flex-1">
        {renderBadgeInformation()}
        <>
          <div className="flex justify-center desktop:justify-start ">
            <div className="relative w-full h-[112px] lg:h-[139px]">
              <div className="bg-transparent dark:border-[#FFFFFF26] border-[1px] border-[#00000026] rounded-[15px] flex flex-row items-center justify-between absolute top-0 left-0 right-0 bottom-0 py-[15px] lg:py-[16px] pl-[20px] lg:pl-[30px] pr-[15px] lg:pr-[20px]">
                <div>
                  <div className="lg:font-[600] capitalize text-black dark:text-white/90">
                    You have Received
                  </div>
                  <div className="mt-[20px] lg:mt-[15px] flex text-black dark:text-white/90 whitespace-nowrap text-normal lg:text-[16px] xl:text-xl font-semibold ">
                    <div className="text-[#9F72FF]">
                      {giftBoxList.length}
                      &nbsp;{" "}
                    </div>
                    Gift Boxes
                  </div>
                  <div
                    onClick={onClickedViewBoxButtonHandler}
                    className="mt-[5px] lg:mt-[15px] text-[14px] leading-[14px] text-black/50 dark:text-white/50 cursor-pointer"
                  >
                    {"view inventory >"}
                  </div>
                </div>
                <div
                  onClick={handleClickGiftBox}
                  className="bg-[#F9EBFF] w-[90px] h-[81px] lg:w-[116px] lg:h-[106px] flex justify-center items-center rounded-[10px]"
                >
                  <Image
                    alt=""
                    src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/gift-box.png`}
                    height={isMobile ? "57px" : "75px"}
                    width={isMobile ? "57px" : "75px"}
                    className={classNames(
                      !giftBoxList.length && "opacity-[.15] cursor-default",
                      "cursor-pointer",
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      </div>
    );
  }, [
    giftBoxList,
    onClickedViewBoxButtonHandler,
    renderBadgeInformation,
    isMobile,
    handleClickGiftBox,
  ]);

  const renderEarningToday = useCallback(() => {
    return (
      <div className="flex flex-row justify-between text-h9">
        <div className="text-black/50 dark:text-[#898989] capitalize">
          {lang["rte/earning-today"]}
        </div>
        <div
          className={cn("text-black font-semibold justify-end flex dark:text-white", "max-w-[50%]")}
        >
          <div className="flex justify-end">
            <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
              {formatIntBalance(earningProfile?.earningToday.RTEarning, 4)}
            </div>
            EP
          </div>
          <div className="flex justify-end">
            <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
              {`& ${formatIntBalance(earningProfile?.earningToday.GTEarning, 4)}`}
            </div>
            FLKZ
          </div>
        </div>
      </div>
    );
  }, [earningProfile?.earningToday.GTEarning, earningProfile?.earningToday.RTEarning, lang]);

  const renderTotalEarning = useCallback(() => {
    return (
      <div className="flex flex-row justify-between text-h9">
        <div className="text-black/50 dark:text-[#898989]">{lang["rte/total-earning"]}</div>
        <div
          className={cn(
            "text-black flex justify-end font-semibold dark:text-white",
            "max-w-[50%] ",
          )}
        >
          <div className="flex justify-end">
            <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
              {`${formatIntBalance(earningProfile?.earningTotal.RTEarning, 4)}`}
            </div>
            EP
          </div>
          <div className="flex justify-end">
            <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
              {`& ${formatIntBalance(earningProfile?.earningTotal.GTEarning, 4)}`}
            </div>
            FLKZ
          </div>
        </div>
      </div>
    );
  }, [earningProfile?.earningTotal.GTEarning, earningProfile?.earningTotal.RTEarning, lang]);

  const handleClickRefillHp = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-refill-hp",
          propsState: {
            currentHP: earningProfile?.hp,
          },
        }),
      );
    },
    [dispatch, earningProfile],
  );

  const onClickedRefillButtonHandler = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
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

  const handleRenderMessageTooltip = useCallback((type: string) => {
    switch (type) {
      case "leftEarning":
        return (
          <div className="flex flex-col gap-[20px] text-[15px] leading-[19.5px] p-[20px]">
            <div>
              <span className="font-[700]">Episodes:&nbsp;</span>
              <span className="font-[400]">
                The maximum number of epsiodes the user can view per day.
              </span>
            </div>
            <div>
              <span className="font-[700]">HP:&nbsp;</span>
              <span className="font-[400]">
                Decreases with each view, and if it is depleted, ENE participation is not possible.
                Refilling is only possible with FLKZ tokens.
              </span>
            </div>
            <div>
              <span className="font-[700]">Stamina:&nbsp;</span>
              <span className="font-[400]">
                Endurance depletes with views, disabling ENE participation when empty. Refill with
                EP tokens or auto-refills at 1 Stamina per hour.
              </span>
            </div>
            <div className="text-[#EE312F] cursor-pointer font-bold text-right got-it">GOT IT</div>
          </div>
        );
      case "rightEarning":
        return (
          <div className="flex flex-col gap-[20px] text-[15px] leading-[19.5px] p-[20px]">
            <div>
              <span className="font-[700]">Badge:&nbsp;</span>
              <span className="font-[400]">
                An item to boost daily earnings or episode limits for your account.
              </span>
            </div>
            <div>
              <span className="font-[700]">Daily Earning Badge:&nbsp;</span>
              <span className="font-[400]">
                A badge that allows you to increase your daily earning limit.
              </span>
            </div>
            <div>
              <span className="font-[700]">Episodes Limit Badge:&nbsp;</span>
              <span className="font-[400]">
                A badge that allows you to increase your daily episodes limit.
              </span>
            </div>
            <div className="text-[#EE312F] cursor-pointer font-bold text-right got-it">GOT IT</div>
          </div>
        );
    }
  }, []);

  return (
    <div className="flex flex-col items-stretch space-y-5">
      {isMobile && (
        <div className="flex flex-col gap-[20px] bg-white select-none dark:bg-[#232323] p-5">
          {renderEarningToday()}
          <div className="flex flex-row justify-between text-h9">
            <div className="text-black/50 capitalize dark:text-[#898989]">
              {lang["rte/episodes-read-today"]}
            </div>
            <div className="text-black font-semibold dark:text-white">
              {earningProfile?.earningToday.episode}
            </div>
          </div>
          {renderTotalEarning()}
          <div className="flex flex-row justify-between text-h9">
            <div className="text-black/50 capitalize dark:text-[#898989]">
              {lang["rte/total-number-of-episodes-read"]}
            </div>
            <div className="text-black font-semibold dark:text-white">
              {earningProfile?.earningTotal.episode}
            </div>
          </div>
        </div>
      )}
      {!isMobile && (
        <Panel>
          <div className="flex px-[40px] py-[30px] gap-[40px]">
            <div className="flex flex-col flex-1">
              <div className="font-[600] dark:text-white">{lang["eae/today"]}</div>
              <div className="flex justify-between items-center py-[15.5px] border-b-[1px] border-black/10 dark:border-white/10">
                <div className="text-[14px] leading-[14px] text-black/50 dark:text-white/50">
                  {lang["rte/earning"]}
                </div>
                <div
                  className={cn(
                    "text-black font-semibold text-[14px] leading-[14px] justify-end flex dark:text-white",
                    "max-w-[50%]",
                  )}
                >
                  <div className="flex justify-end">
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
                      {formatIntBalance(earningProfile?.earningToday.RTEarning, 4)}
                    </div>
                    EP
                  </div>
                  <div className="flex justify-end">
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
                      {`& ${formatIntBalance(earningProfile?.earningToday.GTEarning, 4)}`}
                    </div>
                    FLKZ
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center py-[15.5px] border-b-[1px] border-black/10 dark:border-white/10">
                <div className="text-[14px] leading-[14px] text-black/50 dark:text-white/50">
                  {lang["rte/number-episodes-read"]}
                </div>
                <div className="text-black font-semibold dark:text-white">
                  {earningProfile?.earningToday.episode}
                </div>
              </div>
            </div>
            <div className="flex flex-col flex-1">
              <div className="font-[600] dark:text-white">{lang["eae/total"]}</div>
              <div className="flex justify-between items-center py-[15.5px] border-b-[1px] border-black/10 dark:border-white/10">
                <div className="text-[14px] leading-[14px] text-black/50 dark:text-white/50">
                  {lang["rte/total-earning"]}
                </div>
                <div
                  className={cn(
                    "text-black text-[14px] leading-[14px] flex justify-end font-semibold dark:text-white",
                    "max-w-[50%] ",
                  )}
                >
                  <div className="flex justify-end">
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
                      {`${formatIntBalance(earningProfile?.earningTotal.RTEarning, 4)}`}
                    </div>
                    EP
                  </div>
                  <div className="flex justify-end">
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis mr-1">
                      {`& ${formatIntBalance(earningProfile?.earningTotal.GTEarning, 4)}`}
                    </div>
                    FLKZ
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center py-[15.5px] border-b-[1px] border-black/10 dark:border-white/10">
                <div className="text-[14px] leading-[14px] text-black/50 dark:text-white/50">
                  {lang["rte/total-number-episodes-read"]}
                </div>
                <div className="text-black font-semibold dark:text-white">
                  {earningProfile?.earningTotal.episode}
                </div>
              </div>
            </div>
          </div>
        </Panel>
      )}

      <Panel
        isShadow={false}
        className={cn(
          "py-6 px-5 lg:px-[40px] lg:py-[30px] shrink-1 lg:w-auto !rounded-none lg:!rounded-2xl",
          className,
        )}
      >
        {/* <div className="text-h6 font-semibold dark:text-white">
                    {lang["rte/earning-profile"]}
                </div> */}
        <div className="flex flex-col lg:flex-row w-full gap-[40px] mb-[10px]">
          <div className="flex-1 justify-end flex">
            <ClickTooltip
              className="text-[12px] w-[335px] tooltip-box overflow-y-auto text-start"
              message={handleRenderMessageTooltip("leftEarning")}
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
          {!isMobile && (
            <div className="flex-1 justify-end flex">
              <ClickTooltip
                className="text-[12px] w-[335px] tooltip-box overflow-y-auto text-start"
                message={handleRenderMessageTooltip("rightEarning")}
                positionY="right"
                positionX="bottom"
              >
                <div className="flex justify-center items-center gap-[5px]">
                  <div className="bg-[#00000080] dark:bg-white/50 w-[17px] h-[17px] cursor-pointer rounded-[999px] flex justify-center items-center">
                    <InfoIcon className="fill-white w-[5px] h-[11px]" />
                  </div>
                  <div className="text-[14px] text-black/50 font-[500] dark:text-[#FFFFFF80] leading-[14px]">
                    {lang["enjoy-and-earn/tip"]}
                  </div>
                </div>
              </ClickTooltip>
            </div>
          )}
        </div>
        <div className="flex flex-col lg:flex-row w-full gap-[40px]">
          <div className="flex flex-1 flex-col gap-[20px]">
            <div className="bg-[#0000000D] dark:bg-[#FFFFFF0D] px-[30px] py-[25px] rounded-[15px]">
              <div className="flex flex-row justify-between text-h9">
                <div className="text-black dark:text-white text-[16px] leading-[16px] font-[600]">
                  {lang["rte/episodes"]}
                </div>
                <div className="text-black/40 dark:text-white text-[16px] font-semibold leading-[16px]">
                  <span className="text-black dark:text-white">
                    {earningProfile?.userReadEpisodes}
                  </span>
                  <span className="dark:text-white/40">{`/${earningProfile?.totalEpisodes}`}</span>
                </div>
              </div>
              <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[10px] rounded-3xl relative mt-[10px]">
                <div
                  className={cn(
                    "absolute h-[10px] rounded-3xl",
                    "bg-gradient-to-l from-[#33DB62] to-[#00A646] w-0 transition-[width] duration-500",
                  )}
                  style={{
                    width: `${formatWidth(
                      earningProfile?.userReadEpisodes as number,
                      earningProfile?.totalEpisodes as number,
                    )}%`,
                  }}
                />
              </div>
            </div>
            <div className="bg-[#0000000D] dark:bg-[#FFFFFF0D] px-[30px] py-[20px] rounded-[15px]">
              <div className="flex flex-row justify-between items-center text-[16px]">
                <div className="text-black dark:text-white leading-[16px] font-[600]">
                  {lang["rte/hp"]}
                </div>
                <div className="flex flex-row items-center text-black/30 font-semibold dark:text-white gap-3">
                  <div>
                    <span className="text-black dark:text-white">{Number(earningProfile?.hp)}</span>
                    <span className="dark:text-white/40">/100</span>
                  </div>
                  <Button
                    disabled={Number(earningProfile?.hp) === 100}
                    onClick={handleClickRefillHp}
                    className="outlined-primary text-[#E42D25] !py-[3px] !px-[12px] text-[12px] !leading-[16px] !rounded-[6px] dark:outlined-white"
                  >
                    {lang["rte/refill"]}
                  </Button>
                </div>
              </div>
              <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[10px] rounded-3xl relative mt-[10px]">
                <div
                  className="absolute h-[10px] rounded-3xl bg-gradient-to-l from-[#00A9FF] to-[#0048D4] w-0 transition-[width] duration-500"
                  style={{
                    width: `${formatWidth(Number(earningProfile?.hp) as number, 100)}%`,
                  }}
                />
              </div>
            </div>
            <div className="bg-[#0000000D] dark:bg-[#FFFFFF0D] px-[30px] py-[20px] rounded-[15px]">
              <div className="flex flex-row justify-between items-center text-[16px]">
                <div className="text-black dark:text-white leading-[16px] font-[600]">
                  {lang["rte/stamina"]}
                </div>
                <div className="flex flex-row items-center font-semibold text-black/30 dark:text-white gap-3">
                  <div>
                    <span className="text-black dark:text-white">
                      {Number(parseFloat(userStamina.toString()) || 0)}
                    </span>
                    <span className="dark:text-white/40">/100</span>
                  </div>
                  <Button
                    disabled={Number(userStamina) === 100}
                    onClick={onClickedRefillButtonHandler}
                    className="outlined-primary text-[#E42D25] !py-[3px] !px-[12px] text-[12px] !leading-[16px] !rounded-[6px] dark:outlined-white"
                  >
                    {lang["rte/refill"]}
                  </Button>
                </div>
              </div>
              <div className="bg-[#0000000F] dark:bg-[#FFFFFF1A] h-[10px] rounded-3xl relative mt-[10px]">
                <div
                  className="absolute h-[10px] rounded-3xl bg-gradient-to-l from-[#E42D25] to-[#A52222] w-0 transition-[width] duration-500"
                  style={{
                    width: `${formatWidth(parseFloat(userStamina.toString()), 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
          {!isMobile && renderBadgeAndGiftBox()}
        </div>
      </Panel>
      {isMobile && (
        <Panel className="py-[25px] px-[20px] !rounded-none lg:!rounded-2xl">
          <div className="flex-1 justify-end flex mb-[10px]">
            <ClickTooltip
              className="text-[12px] w-[335px] tooltip-box overflow-y-auto text-start"
              message={handleRenderMessageTooltip("rightEarning")}
              positionY="right"
              positionX="bottom"
            >
              <div className="flex justify-center items-center gap-[5px]">
                <div className="bg-[#00000080] dark:bg-white/50 w-[17px] h-[17px] cursor-pointer rounded-[999px] flex justify-center items-center">
                  <InfoIcon className="fill-white w-[5px] h-[11px]" />
                </div>
                <div className="text-[14px] text-black/50 font-[500] dark:text-[#FFFFFF80] leading-[14px]">
                  {lang["enjoy-and-earn/tip"]}
                </div>
              </div>
            </ClickTooltip>
          </div>
          {renderBadgeAndGiftBox()}
        </Panel>
      )}

      <Panel
        className={cn(
          "!rounded-none lg:!rounded-2xl py-6 px-5 lg:px-[40px] lg:py-[30px] shrink-1 lg:w-auto",
          className,
        )}
      >
        <div
          className="flex justify-between text-[18px] dark:text-white leading-[18px] font-[600] cursor-pointer"
          onClick={() => setOpenTradingHistoryPanel(!openTradingHistoryPanel)}
        >
          {lang["profile/my-activities"]}
          <ArrowSliderIcon
            className={classNames(
              "h-[16px] w-[16px] fill-black dark:fill-white rotate-90",
              openTradingHistoryPanel && "!rotate-[270deg]",
            )}
          />
        </div>
        {openTradingHistoryPanel && (
          <div>
            <MyActivitiesPanel
              className={cn("mt-3 lg:mt-6", { "!rounded-none": isMobile })}
              nftId={String(activeCharacterDetail?.nft?.id)}
            />
          </div>
        )}
      </Panel>
    </div>
  );
};

export default EarningProfile;
