import cn from "classnames";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { AwaitBadgeResponse } from "../classes/Badge";
import { TOfferRecord } from "../classes/History";
import AppContext from "../contexts/AppContext";
import { nftActions } from "../features/marketplace/nftSlice";
import { modalSliceActions } from "../features/modal/modal";
import { collectionActions } from "../features/profile/collectionSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import badgeApi from "../services/query/endpoints/badge";
import { getTokenIcon, getTokenName } from "../utils/common";
import { formatIntBalance } from "../utils/format";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";
import ShoppingCart from "./icons/ShoppingCart";
import VariantIcon from "./icons/VariantIcon";

interface Props {
  className?: string;
}

const BadgeCardPanel = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const [handleUseBadge, responseUseBadge] = badgeApi.useUseBadgeMutation();
  const [handleDisuseBadge, responseDisUseBadge] = badgeApi.useDisuseBadgeMutation();
  const { badgeDetail } = useAppSelector((state) => state.badge);
  const { badge, nft, user, userBadge } = badgeDetail;
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const { offerList } = useAppSelector((state) => state.history);
  const [userOffer, setUserOffer] = useState<TOfferRecord>();
  const { lang } = useContext(AppContext).state;

  const handleClickUseButton = useCallback(
    async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!userBadge?.id) return;
      event.preventDefault();
      const data = await handleUseBadge(userBadge?.id);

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
            title: (data as AwaitBadgeResponse)?.error?.data?.message[0],
          }),
        );
      }
    },
    [userBadge?.id, handleUseBadge, dispatch],
  );

  const handleClickDisUseButton = useCallback(
    async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (!userBadge?.id) return;
      event.preventDefault();
      const data = await handleDisuseBadge(userBadge?.id);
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
            title: (data as AwaitBadgeResponse)?.error?.data?.message[0],
          }),
        );
      }
    },
    [dispatch, handleDisuseBadge, userBadge?.id],
  );

  const handleOpenConfirmPurchaseModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-badge-purchase",
        propsState: badgeDetail,
      }),
    );
  }, [dispatch, badgeDetail]);

  const handleOpenMakeOfferModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/make-badge-offer",
        propsState: badgeDetail,
      }),
    );
  }, [badgeDetail, dispatch]);

  const handleOpenConfirmSellingModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/selling-badge",
        propsState: badgeDetail,
      }),
    );
  }, [dispatch, badgeDetail]);

  const handleOpenAbortSellingModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/abort-selling",
        propsState: {
          id: nft?.id,
          nftType: "Badge",
        },
      }),
    );
  }, [dispatch, nft?.id]);

  const handleOpenCancelOfferModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/cancel-offer",
        propsState: {
          ...userOffer,
          nftId: nft?.id,
          type: "Badge",
        },
      }),
    );
  }, [dispatch, nft?.id, userOffer]);

  useEffect(() => {
    if (!userProfile?.id) return;

    const offerOfUser = offerList?.find((item) => item.user.id === userProfile?.id);
    setUserOffer(offerOfUser);
  }, [offerList, userProfile?.id]);

  useEffect(() => {
    if (responseUseBadge.isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `${badge?.name} is being used`,
        }),
      );
    }
  }, [responseUseBadge.isSuccess, dispatch, badge?.name]);

  useEffect(() => {
    if (responseDisUseBadge.isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `${badge?.name} is not being used`,
        }),
      );
    }
  }, [responseDisUseBadge.isSuccess, dispatch, badge?.name]);

  const renderButtonComponent = useCallback(() => {
    if (userProfile?.id && user?.id === userProfile?.id) {
      return (
        <>
          {nft?.status === "on_sale" ? (
            <Button className="contained-primary w-full mt-8" onClick={handleOpenAbortSellingModal}>
              <div>{lang["comp/abort-selling-on-market"]}</div>
            </Button>
          ) : (
            <>
              {userBadge?.status === "disuse" && (
                <>
                  <Button
                    className="contained-primary w-full mt-8 stroke-primary-btn flex gap-2 justify-center"
                    onClick={handleOpenConfirmSellingModal}
                    disabled={nft?.status === "claim"}
                  >
                    <ShoppingCart />
                    <div>{lang["button/selling-on-market"]}</div>
                  </Button>
                  <Button
                    className="contained-secondary w-full mt-4"
                    onClick={handleClickUseButton}
                    disabled={nft?.status === "claim"}
                  >
                    {lang["button/use"]}
                  </Button>
                </>
              )}

              {userBadge?.status === "use" && (
                <>
                  <Button disabled className="contained-primary w-full mt-8">
                    <div>{lang["comp/abort-selling-on-market"]}</div>
                  </Button>
                  <Button
                    className="contained-secondary w-full mt-4"
                    onClick={handleClickDisUseButton}
                  >
                    {lang["button/disuse"]}
                  </Button>
                </>
              )}
            </>
          )}
        </>
      );
    } else {
      if (!(nft?.status === "on_sale")) return;
      return (
        <>
          <Button
            className="contained-primary w-full mt-8 stroke-primary-btn"
            onClick={handleOpenConfirmPurchaseModal}
          >
            <ShoppingCart />
            <div className="ml-2">
              {lang["comp/buy-with"]} {formatIntBalance(nft?.price)}{" "}
              {getTokenName(nft?.token || "")}
            </div>
          </Button>
          {nft?.availableOffer ? (
            userOffer ? (
              <Button
                className="contained-secondary w-full mt-4 fill-secondary-btn"
                onClick={handleOpenCancelOfferModal}
                disabled={!nft?.availableOffer}
              >
                <VariantIcon />
                <div className="ml-2">{lang["button/cancel-offer"]}</div>
              </Button>
            ) : (
              <Button
                className="contained-secondary w-full mt-4 fill-secondary-btn"
                onClick={handleOpenMakeOfferModal}
              >
                <VariantIcon />
                <div className="ml-2">{lang["button/make-an-offer"]}</div>
              </Button>
            )
          ) : null}
        </>
      );
    }
  }, [
    handleClickDisUseButton,
    handleClickUseButton,
    handleOpenAbortSellingModal,
    handleOpenCancelOfferModal,
    handleOpenConfirmPurchaseModal,
    handleOpenConfirmSellingModal,
    handleOpenMakeOfferModal,
    lang,
    nft?.availableOffer,
    nft?.price,
    nft?.status,
    nft?.token,
    user?.id,
    userBadge?.status,
    userOffer,
    userProfile?.id,
  ]);

  return (
    <Panel className={`!rounded-none md:!rounded-[10px] relative px-2 pb-10 h-fit ${className}`}>
      <div
        className={cn(
          "rounded-xl md:rounded-[10px] h-[337px] lg:h-[522px] w-full",
          "-mt-28 lg:mt-0",
          "bg-cover bg-no-repeat bg-center md:rounded-b-none",
        )}
        style={{ backgroundImage: `url(${nft?.imageUrl})` }}
      ></div>
      <div className="px-[20px] lg:px-[30px] mt-5">
        <div className="flex flex-row items-start justify-between mb-5">
          <div className="text-h3 leading-[30px] font-semibold dark:text-white">{badge?.name}</div>
          <div className="flex flex-row items-center right-0 gap-3 flex-wrap justify-end">
            <div className="bg-[#EEEEEE] dark:bg-white/10 rounded-full py-1 px-3 font-bold text-black dark:text-white text-h9 h-fit">
              #{nft?.id}
            </div>
            {userProfile?.id && user?.id === userProfile?.id && (
              <>
                {nft?.status === "on_sale" && (
                  <div className="py-1 px-2 flex flex-row items-center rounded-md bg-secondary-1 gap-1">
                    <div className="text-white text-h9 font-semibold">
                      {`${formatIntBalance(nft?.price)} ${getTokenName(nft?.token)}`}
                    </div>
                    <div className="w-4 h-4">{getTokenIcon(nft?.token)}</div>
                  </div>
                )}
                {nft?.status === "claim" && (
                  <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                    {lang["comp/in-claim-request"]}
                  </div>
                )}
                {nft?.status !== "on_sale" && userBadge?.status === "use" && (
                  <div className="py-1 px-3 flex flex-row items-center rounded-full bg-[#EE312F] gap-1">
                    <div className="text-white text-h9 font-semibold">{lang["status/in-use"]}</div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        {renderButtonComponent()}
      </div>
    </Panel>
  );
};

export default BadgeCardPanel;
