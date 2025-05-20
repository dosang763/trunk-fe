import Image from "next/image";
import { useRouter } from "next/router";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import { TErrorAPI } from "../../classes/API";
import { ERROR_API_RESPONSE } from "../../classes/Error";
import { MENU_CODE, ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { nftActions } from "../../features/marketplace/nftSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { collectionActions } from "../../features/profile/collectionSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import nftsApi from "../../services/query/endpoints/nfts";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IAbortSellingModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    id: number;
    nftType: "Character" | "Equipment" | "Badge";
  };
}

export default function AbortSellingModal({
  container,
  propsState,
}: IAbortSellingModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const [handleCancelSell, { isSuccess, error }] = nftsApi.useCancelSellNftMutation();
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleClickConfirmCancelBuy = useCallback(() => {
    if (!propsState.id) return;
    dispatch(
      collectionActions.setCollectionFilters({
        page: 1,
      }),
    );
    handleCancelSell(propsState.id);
  }, [handleCancelSell, propsState, dispatch]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      if (router.query.page === MENU_CODE.MARKETPLACE) {
        router.push(ROUTER.MARKETPLACE);
      }
      if (router.pathname === ROUTER.PROFILE) {
        dispatch(collectionActions.resetCollectionState());
        dispatch(nftActions.setTimeStamp());
      }
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Aborted successfully",
          description: `${propsState.nftType} #${propsState.id} has been removed from Marketplace`,
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, propsState, router]);

  useEffect(() => {
    if (error) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
      if ((error as TErrorAPI).data.type !== ERROR_API_RESPONSE.NFT__SALE_NFT__NOT_ON_SALE) {
        router.push(`/${router.query.page}${router.query.tab ? `?tab=${router.query.tab}` : ""}`);
      }
      dispatch(collectionActions.resetCollectionState());
      dispatch(nftActions.setTimeStamp());
      dispatch(modalSliceActions.shiftFromQueue());
    }
  }, [dispatch, error, propsState.id, propsState.nftType, router]);

  return (
    <Modal container={container} className="py-[26px] px-[46px] w-[435px]">
      <div className="w-full">
        <div className="flex justify-center items-center">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/abort-selling.png`}
            alt=""
            width={120}
            height={120}
          />
        </div>
        <div className="text-h4 font-semibold text-center mt-5 dark:text-white">
          {lang["modal/abort-selling-this-item"]}
        </div>
        <div className="flex gap-x-4 mt-9">
          <Button className="contained-default flex-1 h-10 text-base" onClick={handleClosePopup}>
            {lang["button/cancel"]}
          </Button>
          <Button
            className="contained-primary flex-1 h-10 text-base"
            onClick={handleClickConfirmCancelBuy}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
