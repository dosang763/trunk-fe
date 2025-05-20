import BigNumber from "bignumber.js";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import { TOfferRecord } from "../../classes/History";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import offersApi from "../../services/query/endpoints/offers";
import { getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Tooltip from "../bases/Tooltip";

export interface IStateCancelOfferModal extends TOfferRecord {
  nftId: number | string;
  type: "Character" | "Equipment" | "Badge";
}

export interface ICancelOfferModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: IStateCancelOfferModal;
}

export default function CancelOfferModal({
  container,
  propsState,
}: ICancelOfferModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const [handleCancelOffer, { isSuccess, isError, error }] = offersApi.useCancelOfferMutation();
  const { lang } = useContext(AppContext).state;

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleConfirmCancelOffer = useCallback(() => {
    handleCancelOffer(propsState.id);
  }, [handleCancelOffer, propsState.id]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Offer canceled",
          description: `You have canceled the offer for ${propsState.type} ${propsState.nftId}`,
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, propsState]);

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
  }, [isError, dispatch, error]);

  return (
    <Modal container={container} className="!p-14 w-[435px]">
      <div className="w-full">
        <div className="text-h4 font-semibold text-center dark:text-white">
          {lang["modal/cancel-this-offer"]}
        </div>
        <div className="flex flex-col gap-y-4 mt-9">
          <div className="flex justify-between">
            <div className="flex-1 text-base text-black/70 dark:text-[#898989]">
              {propsState.type} ID
            </div>
            <div className="flex-1 text-base text-black dark:text-white font-semibold text-right">
              {`#${propsState.nftId}`}
            </div>
          </div>
          <div className="flex justify-between">
            <div className="flex-1 text-base text-black/70 dark:text-[#898989]">
              {lang["modal/total-bid-amount-fee"]}
            </div>
            <div className="flex-1 text-base text-black dark:text-white font-semibold text-right max-w-[45%]">
              <Tooltip
                // message={`${formatIntBalance(
                //     new BigNumber(propsState.price).plus(propsState.fee).toFixed()
                // )} ${getTokenName(propsState.token)}`}
                message={`${formatIntBalance(
                  new BigNumber(propsState.price).toFixed(),
                )} ${getTokenName(propsState.token)}`}
                classNameChildren="max-w-full"
                className="whitespace-nowrap"
              >
                <div className="text-ellipsis overflow-hidden whitespace-nowrap text-right">
                  {`${formatIntBalance(
                    new BigNumber(propsState.price)
                      // .plus(propsState.fee)
                      .toFixed(),
                  )} ${getTokenName(propsState.token)}`}
                </div>
              </Tooltip>
            </div>
          </div>
        </div>
        <div className="flex gap-x-4 mt-9">
          <Button className="contained-default flex-1 h-10 text-base" onClick={handleClosePopup}>
            {lang["button/cancel"]}
          </Button>
          <Button
            className="contained-primary flex-1 h-10 text-base"
            onClick={handleConfirmCancelOffer}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
