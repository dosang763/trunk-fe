import { useCallback, useContext, useEffect } from "react";
import { ETypeUpdateRequest } from "../../classes/Contract";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { walletActions } from "../../features/profile/walletSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import walletApi from "../../services/query/endpoints/wallet";
import { getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IConfirmYourClaimTokenModalProps {
  container: HTMLElement;
  propsState: {
    asset: ETypeUpdateRequest;
    amount: string;
    networkClaim: number;
    isWebtoonAuthor?: boolean;
    setIsRefeshWidhrawHistory?: Function;
  };
}

function ConfirmYourClaimTokenModal({ container, propsState }: IConfirmYourClaimTokenModalProps) {
  const dispatch = useAppDispatch();
  const [handleRequestClaimRequest, { isSuccess, isError }] =
    walletApi.useRequestWithdrawMutation();

  const [handleRequestClaimRequestWebtoonAuthor, { isSuccess: isSuccess2, isError: isError2 }] =
    walletApi.useRequestWithdrawWebtoonAuthorMutation();

  const { lang } = useContext(AppContext).state;

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(async () => {
    if (propsState.isWebtoonAuthor) {
      handleRequestClaimRequestWebtoonAuthor({
        amount: propsState.amount,
        chainId: propsState.networkClaim,
      });
    } else {
      handleRequestClaimRequest({
        type: propsState.asset as ETypeUpdateRequest,
        amount: propsState.amount,
        chainId: propsState.networkClaim,
      });
    }
  }, [handleRequestClaimRequestWebtoonAuthor, handleRequestClaimRequest, propsState]);

  useEffect(() => {
    if (isSuccess || isSuccess2) {
      dispatch(walletActions.handleSetRequestStatus(true));
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Request submitted",
          description: "Your claim request has been submitted successfully.",
        }),
      );
    }

    if (isSuccess2 && propsState?.setIsRefeshWidhrawHistory) {
      propsState?.setIsRefeshWidhrawHistory(true);
    }

    return () => {
      dispatch(walletActions.handleSetRequestStatus(false));
    };
  }, [isSuccess, isSuccess2, dispatch]);

  useEffect(() => {
    if (isError || isError2) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [isError, isError2, dispatch]);

  return (
    <Modal container={container} className="w-[435px] !p-14">
      <div className="w-full">
        <div className="text-h4 font-semibold dark:text-white text-center">
          {lang["modal/confirm-your-claim"]}
        </div>
        <div className="mt-9 text-base w-full">
          <div className="flex flex-row justify-between items-center">
            <div className="text-black/70 dark:text-[#898989]">{lang["profile/asset"]}</div>
            <div className="text-black font-semibold dark:text-white">
              {getTokenName(propsState.asset)}
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-black/70 dark:text-[#898989]">{lang["profile/amount"]}</div>
            <div className="text-black font-semibold dark:text-white">
              {`${formatIntBalance(propsState.amount)}`}
            </div>
          </div>
          <div className="mt-9 flex flex-row items-center w-full">
            <Button
              className="outlined-gray mr-[7.5px] w-1/2 h-10"
              onClick={handleOnClickCancelButton}
            >
              {lang["button/cancel"]}
            </Button>
            <Button
              className="contained-primary ml-[7.5px] w-1/2 h-10"
              onClick={handleOnclickConfirmButton}
            >
              {lang["button/confirm"]}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmYourClaimTokenModal;
