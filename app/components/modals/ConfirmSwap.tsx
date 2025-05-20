import { useCallback, useContext, useEffect } from "react";
import { ETypeUpdateRequest } from "../../classes/Contract";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { walletActions } from "../../features/profile/walletSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import swapApi from "../../services/query/endpoints/swap";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IConfirmSwapModalProps {
  container: HTMLElement;
  propsState: {
    transferFromGlobalCoin: boolean;
    amount: string;
    srtValue: string;
    asset: ETypeUpdateRequest;
    networkClaim: number;
  };
}

function ConfirmSwapModal({ container, propsState }: IConfirmSwapModalProps) {
  const { transferFromGlobalCoin, amount, srtValue, asset } = propsState;
  const dispatch = useAppDispatch();

  const [handleSwapRequest, { isSuccess, isError, error }] = swapApi.useSwapMutation();

  const { lang } = useContext(AppContext).state;

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(async () => {
    handleSwapRequest({
      tokenType: asset as ETypeUpdateRequest,
      amount: transferFromGlobalCoin ? +amount : +srtValue,
      // chainId: networkClaim,
    });
  }, [handleSwapRequest, amount, srtValue, asset, transferFromGlobalCoin]);

  const renderNameToken = useCallback(
    (revert: boolean) => {
      const { transferFromGlobalCoin } = propsState;
      const isSgtToken = revert ? !transferFromGlobalCoin : transferFromGlobalCoin;
      return isSgtToken ? lang["swap/flkz"] : lang["swap/ep"];
    },
    [propsState, lang],
  );

  useEffect(() => {
    if (isSuccess) {
      dispatch(walletActions.handleSetRequestStatus(true));
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Swap Successful!",
          description: "Your transaction has been completed.",
        }),
      );
    }

    return () => {
      dispatch(walletActions.handleSetRequestStatus(false));
    };
  }, [isSuccess, dispatch]);

  useEffect(() => {
    if (isError && error) {
      let title = "Something went wrong!";
      if ("status" in error) {
        const errMsgRaw = "error" in error ? error.error : JSON.stringify(error.data);
        title = JSON.parse(errMsgRaw).message[0];
      }
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(walletActions.setErrorMsgSwap(title));
      // dispatch(
      //     toastMessageActions.addToastMessage({
      //         title,
      //         type: "danger",
      //     })
      // );
    }
  }, [isError, dispatch, error]);

  return (
    <Modal container={container} className="w-[435px] !p-14">
      <div className="w-full">
        <div className="text-h4 font-semibold dark:text-white text-center">
          {lang["modal/confirm-your-swap"]}
        </div>
        <div className="mt-9 text-base w-full">
          <div className="flex flex-row justify-between items-center">
            <div className="text-black/70 dark:text-[#898989]">{renderNameToken(false)}</div>
            <div className="text-black font-semibold dark:text-white">
              {/* {getTokenName(propsState.asset)} */}
              {`${formatIntBalance(transferFromGlobalCoin ? amount : srtValue)}`}
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-black/70 dark:text-[#898989]">{renderNameToken(true)}</div>
            <div className="text-black font-semibold dark:text-white">
              {`${formatIntBalance(transferFromGlobalCoin ? srtValue : amount)}`}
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

export default ConfirmSwapModal;
