import BigNumber from "bignumber.js";
import moment from "moment";
import { useRouter } from "next/router";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect, useState } from "react";
import { TErrorAPI } from "../../classes/API";
import { ERROR_API_RESPONSE } from "../../classes/Error";
import { TOfferRecord } from "../../classes/History";
import { TAB_ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import offersApi from "../../services/query/endpoints/offers";
import { getTokenName } from "../../utils/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IStateAcceptOfferModal extends TOfferRecord {
  nftId: number | string;
  nftType: "Character" | "Equipment" | "Badge";
}

export interface IAcceptOfferModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: IStateAcceptOfferModal;
}

export default function AcceptOfferModal({
  container,
  propsState,
}: IAcceptOfferModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const [handleAcceptOffer, { isSuccess, error }] = offersApi.useApproveOfferMutation();

  const {
    marketFee: { marketFee, creatorFee },
  } = useAppSelector((state) => state.marketplace);

  const router = useRouter();

  const { lang } = useContext(AppContext).state;

  const [totalFee, setTotalFee] = useState<number>(0);
  const [priceReceived, setPriceReceived] = useState(0);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleConfirmAcceptOffer = useCallback(() => {
    handleAcceptOffer(propsState.id);
  }, [handleAcceptOffer, propsState.id]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      router.push(`/${router.query.page}${router.query.tab ? `?${TAB_ROUTER.MY_COLLECTION}` : ""}`);
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Acceptance confirmed",
          description: `You have sold ${propsState.nftType} ${propsState.nftId} to ${propsState.from}`,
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
      if ((error as TErrorAPI).data.type === ERROR_API_RESPONSE.OFFER__NOT_OWNER) {
        router.push(`/${router.query.page}${router.query.tab ? `?tab=${router.query.tab}` : ""}`);
      }
      dispatch(modalSliceActions.shiftFromQueue());
    }
  }, [dispatch, error, propsState.id, propsState.nftType, router]);

  useEffect(() => {
    const totalFee = parseFloat((Number(marketFee) + Number(creatorFee)).toFixed(4));
    const priceReceived =
      +propsState.price > 0
        ? new BigNumber(propsState.price)
            .minus(parseFloat((Number(marketFee) + Number(creatorFee)).toFixed(4)))
            .toFixed()
        : 0;
    setTotalFee(totalFee);
    setPriceReceived(+priceReceived);
  }, [propsState.price, marketFee, creatorFee]);

  return (
    <Modal container={container} className="!p-14 w-[435px]">
      <div className="w-full">
        <div className="text-h4 font-semibold text-center dark:text-white">
          {lang["modal/confirm-your-acceptance"]}
        </div>
        <div className="flex flex-col gap-y-4 mt-9">
          <div className="flex justify-between gap-x-2">
            <div className="flex-1 text-base text-black/70 dark:text-[#898989]">
              {propsState.nftType} ID
            </div>
            <div className="flex-1 text-base text-black dark:text-white font-semibold text-right">
              {`#${propsState.nftId}`}
            </div>
          </div>
          <div className="flex justify-between gap-x-2">
            <div className="flex-1 text-base text-black/70 dark:text-[#898989]">
              {lang["modal/offer"]}{" "}
              {`(${
                lang["confirm-your-purchase/fee-included"]
              } ${totalFee} ${getTokenName(propsState.token)})`}
            </div>
            <div className="text-base text-black dark:text-white font-semibold text-right">
              {`${priceReceived} ${getTokenName(propsState.token)}`}
            </div>
          </div>
          <div className="flex justify-between gap-x-2">
            <div className="flex-1 text-base text-black/70 dark:text-[#898989]">
              {lang["modal/buyer"]}
            </div>
            <div className="flex-1 text-base text-black dark:text-white font-semibold text-right w-1/2 text-ellipsis overflow-hidden whitespace-nowrap">
              {propsState.from}
            </div>
          </div>
          <div className="flex justify-between gap-x-2">
            <div className="flex-1 text-base text-black/70 dark:text-[#898989]">
              {lang["modal/date-offered"]}
            </div>
            <div className="flex-1 text-base text-black dark:text-white font-semibold text-right">
              {moment(propsState.createdAt).format("MM/DD/YYYY")}
            </div>
          </div>
        </div>
        <div className="flex gap-x-4 mt-9">
          <Button className="contained-default flex-1 h-10 text-base" onClick={handleClosePopup}>
            {lang["button/cancel"]}
          </Button>
          <Button
            className="contained-primary flex-1 h-10 text-base"
            onClick={handleConfirmAcceptOffer}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
