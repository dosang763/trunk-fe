import BigNumber from "bignumber.js";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect, useMemo } from "react";
import { TGiftBox } from "../../classes/GiftBox";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import giftBoxApi from "../../services/query/endpoints/giftBox";
import { getTokenIcon, getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IOpenGiftBoxModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: TGiftBox;
}

export default function OpenGiftBoxModal({
  container,
  propsState,
}: IOpenGiftBoxModalProps): React.ReactElement {
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const dispatch = useAppDispatch();

  const [handleClaimGiftBox, { isSuccess, isError, data }] = giftBoxApi.useClaimGiftBoxMutation();

  const { lang } = useContext(AppContext).state;

  const errorMsg = useMemo(() => {
    if (
      new BigNumber(propsState.openingCost).gt(
        (propsState?.costToken === "0" ? userProfile?.RTAvailable : userProfile?.GTAvailable) ||
          "0",
      )
    ) {
      return "Insufficient balance";
    }
    return "";
  }, [
    propsState?.costToken,
    propsState.openingCost,
    userProfile?.GTAvailable,
    userProfile?.RTAvailable,
  ]);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleConfirmCancelOffer = useCallback(() => {
    handleClaimGiftBox({ id: propsState.id });
  }, [handleClaimGiftBox, propsState.id]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/open-gift-box-success",
          propsState: data?.data,
        }),
      );
      dispatch(modalSliceActions.shiftFromQueue());
    }
  }, [isSuccess, dispatch, data]);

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
  }, [isError, dispatch]);

  return (
    <Modal container={container} className="py-[26px] px-7 lg:px-[46px] lg:w-[435px]">
      <div className="w-full">
        <div className="text-h4 font-semibold text-center dark:text-white">
          {lang["modal/open-gift-box"]}
        </div>
        <div className="flex flex-col gap-y-[10px] mt-9 items-center">
          <div className="w-[80px] h-[80px]">{getTokenIcon(propsState.costToken)}</div>
          <div className="text-h4 font-semibold text-secondary-1 text-center">
            {`${formatIntBalance(propsState.openingCost)} ${getTokenName(propsState.costToken)}`}
          </div>
          <div className="text-h7 text-center dark:text-white">
            {lang["modal/are-you-sure-open-gift"]} <br /> {lang["modal/gift-box"]}
          </div>
          <div className="text-main text-h9 h-[18px]">{errorMsg && errorMsg}</div>
        </div>
        <div className="flex gap-x-4 mt-9">
          <Button
            className="outlined-gray flex-1 h-10 text-base dark:border-[#4E5156]"
            onClick={handleClosePopup}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            className="contained-primary flex-1 h-10 text-base"
            onClick={handleConfirmCancelOffer}
            disabled={!!errorMsg}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
