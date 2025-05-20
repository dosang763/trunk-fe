import cn from "classnames";
import Link from "next/link";
import { useCallback, useContext, useEffect, useState } from "react";
import { TOfferRecord } from "../classes/History";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import equipmentApi from "../services/query/endpoints/equipment";
import userApi from "../services/query/endpoints/user";
import { getTokenName } from "../utils/common";
import { formatIntBalance } from "../utils/format";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";
import ArrowGrowthIcon from "./icons/ArrowGrowthIcon";
import ShoppingCart from "./icons/ShoppingCart";
import VariantIcon from "./icons/VariantIcon";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { collectionActions } from "../features/profile/collectionSlice";
import { nftActions } from "../features/marketplace/nftSlice";
import { ROUTER } from "../constants/route";

interface Props {
  className?: string;
}

const EquipmentCardPanel = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { equipmentDetail } = useAppSelector((state) => state.equipment);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const permissionState = useAppSelector((state) => state.auth);

  const { equipment, nft, user, itemConfig } = equipmentDetail;
  const { offerList } = useAppSelector((state) => state.history);
  const [userOffer, setUserOffer] = useState<TOfferRecord>();

  const nftState = useAppSelector((state) => state.nft);
  const [getEquipmentMaxLevel] = equipmentApi.useLazyGetEquipmentMaxLevelQuery();
  const [getPermission] = userApi.useLazyGetUserPermissionQuery();
  const { lang } = useContext(AppContext).state;

  const [setRemoveEquipment, { isSuccess }] = equipmentApi.useSetUnEquipEquipmentMutation();

  const handleClickDisUseButton = useCallback(
    async (nftEquipmentId: number) => {
      if (!nftEquipmentId) return;

      await setRemoveEquipment(nftEquipmentId);

      dispatch(collectionActions.resetCollectionState());
      dispatch(
        collectionActions.setCollectionFilters({
          page: 1,
        }),
      );
      dispatch(nftActions.setTimeStamp());
    },
    [setRemoveEquipment, dispatch],
  );

  const handleOpenConfirmPurchaseModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-equipment-purchase",
        propsState: equipmentDetail,
      }),
    );
  }, [dispatch, equipmentDetail]);

  const handleOpenMakeOfferModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/make-equipment-offer",
        propsState: equipmentDetail,
      }),
    );
  }, [dispatch, equipmentDetail]);

  const handleOpenConfirmSellingModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/selling-equipment",
        propsState: equipmentDetail,
      }),
    );
  }, [dispatch, equipmentDetail]);

  const handleOpenAbortSellingModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/abort-selling",
        propsState: {
          id: nft?.id,
          nftType: "Equipment",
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
          type: "Equipment",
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
    getEquipmentMaxLevel({
      type: equipment?.itemType as string,
    });
  }, [equipment?.itemType, getEquipmentMaxLevel]);

  useEffect(() => {
    getPermission(undefined);
  }, [getPermission]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Update successfully.",
          description: `Equipment #${nft?.id} is not being used`,
        }),
      );
    }
  }, [dispatch, isSuccess, nft?.id]);

  const renderButtonComponent = useCallback(
    (upgradeCost: number, token: string | undefined) => {
      if (userProfile?.id && user?.id === userProfile?.id) {
        return (
          <>
            {nft?.status === "on_sale" ? (
              <Button
                className="contained-primary w-full mt-8"
                onClick={handleOpenAbortSellingModal}
              >
                <div>{lang["common/abort-selling-on-market"]}</div>
              </Button>
            ) : (
              <>
                <Button
                  className="contained-primary w-full mt-8 stroke-primary-btn"
                  onClick={handleOpenConfirmSellingModal}
                  disabled={
                    permissionState.authPermission?.listEquipment === false ||
                    nft?.status === "claim" ||
                    nft?.status === "be_used"
                  }
                >
                  <ShoppingCart />
                  <div className="ml-2">{lang["comp/selling-on-market"]}</div>
                </Button>
                <Link href={`${ROUTER.MY_EQUIPMENT}/${nft?.id}/upgrade`}>
                  <Button
                    className="contained-secondary w-full mt-4 fill-secondary-btn"
                    disabled={
                      permissionState.authPermission.upgradeEquipment === false ||
                      nft?.status === "claim" ||
                      Number(equipment?.level) >= Number(nftState.equipmentMaxLevel) ||
                      nft?.status === "be_used"
                    }
                  >
                    <ArrowGrowthIcon />
                    <div className="ml-2">
                      {lang["button/upgrade"]} {`(${upgradeCost} ${token})`}
                    </div>
                  </Button>
                </Link>

                {nft?.status === "be_used" && (
                  <Button
                    className="contained-secondary w-full mt-4"
                    onClick={() => handleClickDisUseButton(nft.id)}
                  >
                    {lang["button/disuse"]}
                  </Button>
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
              disabled={permissionState.authPermission?.purchaseEquipment === false}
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
                  disabled={permissionState.authPermission?.makeEquipmentOffer === false}
                >
                  <VariantIcon />
                  <div className="ml-2">{lang["button/make-an-offer"]}</div>
                </Button>
              )
            ) : null}
          </>
        );
      }
    },
    [
      equipment?.level,
      handleClickDisUseButton,
      handleOpenAbortSellingModal,
      handleOpenCancelOfferModal,
      handleOpenConfirmPurchaseModal,
      handleOpenConfirmSellingModal,
      handleOpenMakeOfferModal,
      lang,
      nft?.availableOffer,
      nft?.id,
      nft?.price,
      nft?.status,
      nft?.token,
      nftState.equipmentMaxLevel,
      permissionState.authPermission?.listEquipment,
      permissionState.authPermission?.makeEquipmentOffer,
      permissionState.authPermission?.purchaseEquipment,
      permissionState.authPermission.upgradeEquipment,
      user?.id,
      userOffer,
      userProfile?.id,
    ],
  );

  return (
    <Panel className={`!rounded-none md:!rounded-[10px] relative md:px-2 pb-10 h-fit ${className}`}>
      <div
        className={cn(
          "md:rounded-[10px] h-[337px] lg:h-[522px] w-full",
          "-mt-28 lg:mt-0",
          "bg-cover bg-no-repeat bg-center md:rounded-b-none",
        )}
        style={{ backgroundImage: `url(${nft?.imageUrl})` }}
      ></div>
      <div className="px-[20px] lg:px-[30px] mt-5">
        <div className="flex flex-row items-center justify-between mb-5">
          <div className="text-h3 font-semibold dark:text-white">#{nft?.id}</div>
          <div className="flex flex-row right-0 gap-3">
            <div className="ml-3 bg-[#EEEEEE] dark:bg-white/10 rounded-full py-1 px-3 font-bold text-black dark:text-white text-h9 h-fit">
              Lvl {equipment?.level}
            </div>
            {userProfile?.id && user?.id === userProfile?.id && (
              <>
                {nft?.status === "on_sale" && (
                  <div className="py-1 px-3 flex flex-row items-center rounded-xl bg-[#EE312F] gap-1">
                    {/* <div className="w-4 h-4">{getTokenIcon(nft?.token)}</div> */}
                    <div className="text-white text-h9 font-semibold">
                      {`${formatIntBalance(nft?.price)} ${getTokenName(
                        nft?.token,
                      )} ${lang["status/on-sale"]}`}
                    </div>
                  </div>
                )}
                {nft?.status === "claim" && (
                  <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                    {lang["comp/in-claim-request"]}
                  </div>
                )}
                {nft?.status === "be_used" && (
                  <div className="py-1 px-3 text-black text-h9 font-semibold flex flex-row items-center rounded-full bg-[#E4F4B5] gap-1">
                    <Link href={`${ROUTER.MY_CHARACTER}/${equipment?.character.nft.id}`}>
                      {`${lang["status/in-use-with"]} #${equipment?.character.nft.id}`}
                    </Link>{" "}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        {renderButtonComponent(
          Number(itemConfig?.upgradeCost),
          getTokenName(itemConfig?.costToken || ""),
        )}
      </div>
    </Panel>
  );
};

export default EquipmentCardPanel;
