import BigNumber from "bignumber.js";
import classNames from "classnames";
import cn from "classnames";
import Link from "next/link";
import React, { useCallback, useContext, useEffect, useMemo } from "react";
import { AwaitBadgeResponse } from "../classes/Badge";
import { TBadgesConfig } from "../classes/User";
import AppContext from "../contexts/AppContext";
import { nftActions } from "../features/marketplace/nftSlice";
import { modalSliceActions } from "../features/modal/modal";
import { collectionActions } from "../features/profile/collectionSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../hooks/common";
import badgeApi from "../services/query/endpoints/badge";
import { getBenefitType, getRequirementType, getTokenName } from "../utils/common";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";

type Props = {
  title: string;
  image: string;
  link?: string;
  priceAmount?: string | number;
  idItem: string | number;
  nft?: {
    badges: TBadgesConfig;
    id: number;
    status: string;
    imageUrl: string;
    thumbnailUrl: string;
  };
  className?: string;
  badgesConfig: TBadgesConfig;
  status?: string;
  isCheck?: boolean;
  groupClassName?: {
    imageClassName?: string;
  };
  inClaimRequest?: boolean;
  inMyBadgeModal?: boolean;
};

const BadgeItemCollection: React.FC<Props> = ({
  title,
  link,
  priceAmount,
  idItem,
  nft,
  className,
  badgesConfig,
  status,
  groupClassName,
  inClaimRequest,
  inMyBadgeModal,
  isCheck,
}) => {
  const [handleUseBadge, responseUseBadge] = badgeApi.useUseBadgeMutation();
  const [handleDisuseBadge, responseDisUseBadge] = badgeApi.useDisuseBadgeMutation();
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const handleClickClaimButton = useCallback(
    (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!idItem) return;
      event.preventDefault();
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-your-claim-badge",
          propsState: {
            ...badgesConfig,
            badgeID: idItem,
          },
        }),
      );
    },
    [badgesConfig, dispatch, idItem],
  );

  const handleClickUseButton = useCallback(
    async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!idItem) return;
      event.preventDefault();
      const data = await handleUseBadge(idItem);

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
    [idItem, handleUseBadge, dispatch],
  );

  const handleClickDisUseButton = useCallback(
    async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!idItem) return;
      event.preventDefault();
      const data = await handleDisuseBadge(idItem);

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
    [dispatch, handleDisuseBadge, idItem],
  );

  const handleClickSellButton = useCallback(
    (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!idItem) return;
      event.preventDefault();
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/selling-badge",
          propsState: {
            nft: {
              id: nft?.id,
            },
            badge: badgesConfig,
          },
        }),
      );
    },
    [badgesConfig, dispatch, idItem, nft?.id],
  );

  const handleOpenConfirmSellingModal = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/abort-selling",
          propsState: {
            id: nft?.id,
            nftType: "Badge",
          },
        }),
      );
    },
    [dispatch, nft?.id],
  );
  const badgeInfo = useMemo(
    () => ({
      name: nft?.badges.name || badgesConfig.name,
      bonusType: nft?.badges.benefitType || badgesConfig.benefitType,
      bonusAmount: nft?.badges.benefitAmount || badgesConfig.benefitAmount,
      img: nft?.thumbnailUrl || badgesConfig.thumbnailUrl,
    }),
    [
      badgesConfig.benefitAmount,
      badgesConfig.benefitType,
      badgesConfig.thumbnailUrl,
      badgesConfig.name,
      nft?.badges.benefitAmount,
      nft?.badges.benefitType,
      nft?.badges.name,
      nft?.thumbnailUrl,
    ],
  );
  const renderChildren = useCallback(() => {
    const maxReadAmount =
      status !== "none"
        ? Number.parseFloat(String(priceAmount))
        : Number.parseFloat(String(badgesConfig.requirementAmount));

    return (
      <Panel
        className={cn(
          "w-full pb-8 transition-all",
          !inMyBadgeModal && {
            "lg:hover:shadow-lg lg:hover:scale-[1.15]": link,
            "cursor-pointer": link,
          },
          isCheck && inMyBadgeModal && "border-[3px] border-red-500",
          className,
        )}
      >
        <div
          className={cn(
            "bg-cover bg-no-repeat bg-center rounded-t-xl h-item-thumbnail-h w-full relative",
            groupClassName?.imageClassName,
          )}
          style={{ backgroundImage: `url(${badgeInfo.img})` }}
        >
          <div className="absolute top-4 left-5 flex gap-2">
            {status !== "none" && nft?.id && !inMyBadgeModal && (
              <div className=" bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
                #{nft.id}
              </div>
            )}
            {status === "use" && !inMyBadgeModal && (
              <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                {lang["comp/using"]}
              </div>
            )}
            {nft?.status === "on_sale" && !inMyBadgeModal && (
              <div className="text-caption-3 py-1 px-2 bg-main rounded-md ml-1 text-white">
                {lang["card/on-sale"]}
              </div>
            )}
            {inClaimRequest && !inMyBadgeModal && (
              <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                {lang["comp/in-claim-request"]}
              </div>
            )}
          </div>
        </div>
        <div className="px-5">
          <div className="flex mt-5 lg:gap-[10px] justify-between lg:justify-normal">
            <div className="text-h7 text-black dark:text-white font-semibold">{title}</div>
            {inMyBadgeModal && (
              <div className="flex gap-2">
                {status !== "none" && nft?.id && (
                  <div className=" bg-[#0000000F] py-1 px-2 rounded-[999px] text-black dark:text-white text-[14px] leading-[16px] font-bold">
                    #{nft.id}
                  </div>
                )}
                {status === "use" && (
                  <div className="text-caption-3 py-1 px-2 bg-[#EE312F] rounded-[999px] ml-1leading-[12px] capitalize text-white">
                    {lang["status/in-use"]}
                  </div>
                )}
                {nft?.status === "on_sale" && (
                  <div className="text-caption-3 py-1 px-2 bg-main rounded-md ml-1 text-white">
                    {lang["card/on-sale"]}
                  </div>
                )}
                {inClaimRequest && (
                  <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                    {lang["comp/in-claim-request"]}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="mt-3">
            <div className="flex flex-row items-center justify-between">
              <div className="text-h10 text-black/30 dark:text-[#595B5F]">
                {getRequirementType(badgesConfig?.requirementType)}
              </div>
              <div className="text-h9 text-black/30 dark:text-[#595B5F]">
                <span className="font-semibold text-black dark:text-white">
                  {Number.parseFloat(String(priceAmount))}
                </span>
                /{maxReadAmount}
              </div>
            </div>
            <div className="mt-2 h-1 rounded-3xl relative bg-black/[.06] dark:bg-[#2F2F2F]">
              <div
                className={classNames(
                  "absolute h-1 rounded-3xl bg-secondary-1 max-w-full",
                  inMyBadgeModal && "!bg-[#E42D25] !h-[5px]",
                )}
                style={{
                  width: `${new BigNumber(priceAmount || "0").div(maxReadAmount).times(100)}%`,
                }}
              ></div>
            </div>
            <div className="mt-4 flex flex-row items-center justify-between">
              <div className="text-h10 text-black/30 dark:text-[#595B5F]">
                {lang["modal/bonus"]}
              </div>
              <div
                className={classNames(
                  "text-h9 font-semibold text-black dark:text-white",
                  inMyBadgeModal && "leading-[18px]",
                )}
              >
                <span className="text-secondary-2">{`+${badgeInfo.bonusAmount}% `}</span>
                {getBenefitType(badgeInfo.bonusType)}
              </div>
            </div>
            {nft?.status !== "on_sale" && !inMyBadgeModal && (
              <>
                {status === "none" && (
                  <Button
                    disabled
                    className="contained-primary mt-4 w-full !text-h9 "
                    size="xs"
                    onClick={handleClickClaimButton}
                  >
                    {`Claim (${parseFloat(
                      badgesConfig.claimCost,
                    )} ${getTokenName(badgesConfig.costToken)})`}
                  </Button>
                )}
                {status === "claim" && (
                  <Button
                    className="contained-primary mt-4 w-full !text-h9"
                    size="xs"
                    onClick={handleClickClaimButton}
                  >
                    {`${lang["comp/claim"]} (${parseFloat(
                      badgesConfig.claimCost,
                    )} ${getTokenName(badgesConfig.costToken)})`}
                  </Button>
                )}
                {status === "use" && (
                  <div className="mt-4 flex flex-row space-x-2">
                    <Button
                      className="contained-secondary w-1/2 !text-h9"
                      size="xs"
                      onClick={handleClickDisUseButton}
                    >
                      {lang["button/disuse"]}
                    </Button>
                    <Button
                      disabled
                      className="contained-primary w-1/2 !text-h9"
                      size="xs"
                      onClick={handleClickSellButton}
                    >
                      {lang["button/sell"]}
                    </Button>
                  </div>
                )}
                {status === "disuse" && (
                  <div className="mt-4 flex flex-row space-x-2">
                    <Button
                      disabled={inClaimRequest}
                      className="contained-secondary w-1/2 !text-h9"
                      size="xs"
                      onClick={handleClickUseButton}
                    >
                      {lang["button/use"]}
                    </Button>
                    <Button
                      disabled={inClaimRequest}
                      className={"contained-primary w-1/2 !text-h9"}
                      size="xs"
                      onClick={handleClickSellButton}
                    >
                      {lang["button/sell"]}
                    </Button>
                  </div>
                )}
              </>
            )}
            {nft?.status === "on_sale" && !inMyBadgeModal && (
              <div className="mt-4 flex flex-row space-x-2">
                <Button
                  className={"contained-primary !text-h9 w-full"}
                  onClick={handleOpenConfirmSellingModal}
                  size="xs"
                >
                  {lang["common/abort-selling-on-market"]}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Panel>
    );
  }, [
    status,
    priceAmount,
    badgesConfig.requirementAmount,
    badgesConfig?.requirementType,
    badgesConfig.claimCost,
    badgesConfig.costToken,
    link,
    className,
    groupClassName?.imageClassName,
    badgeInfo.img,
    badgeInfo.bonusAmount,
    badgeInfo.bonusType,
    nft?.id,
    nft?.status,
    lang,
    inClaimRequest,
    title,
    handleClickClaimButton,
    handleClickDisUseButton,
    handleClickSellButton,
    handleClickUseButton,
    handleOpenConfirmSellingModal,
    isCheck,
    inMyBadgeModal,
  ]);

  useEffect(() => {
    if (responseUseBadge.isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `${badgeInfo?.name} is being used`,
        }),
      );
    }
  }, [responseUseBadge.isSuccess, dispatch, badgeInfo?.name]);

  useEffect(() => {
    if (responseDisUseBadge.isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `${badgeInfo?.name} is not being used`,
        }),
      );
    }
  }, [responseDisUseBadge.isSuccess, dispatch, badgeInfo?.name]);

  return link && !inMyBadgeModal ? <Link href={link}>{renderChildren()}</Link> : renderChildren();
};

export default BadgeItemCollection;
