import { BigNumber, ethers } from "ethers";
import { useCallback, useContext, useEffect, useState } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { walletActions } from "../../features/profile/walletSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import { useTMGInternalContract } from "../../hooks/useContract";
import { useConnectWallet } from "../../hooks/useWeb3Activity";
import { shortenAddress } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import { VALUE_SGT } from "./SendTokenModal";
import { PROVIDER } from "../../constants/providers";

export interface IConfirmSendTokenProps {
  container: HTMLElement;
  propsState: {
    address: string;
    gas: string;
    amount: string;
    amountToken: string;
    networkToken: string;
    valueAssetToken: string;
  };
}

function ConfirmSendTokenModal({ container, propsState }: IConfirmSendTokenProps) {
  const { address, gas, amount, amountToken, networkToken, valueAssetToken } = propsState;
  const { library, privateKey, chainId } = useConnectWallet();

  const contractTMG = useTMGInternalContract(chainId, privateKey);

  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useAppDispatch();

  const { lang } = useContext(AppContext).state;

  const handleOnClickReject = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleTransferNativeToken = useCallback(
    async (value: BigNumber) => {
      if (privateKey) {
        const wallet = new ethers.Wallet(privateKey, library);
        const tx = {
          to: address,
          value,
          gasPrice: wallet.getGasPrice(),
        };
        await wallet.sendTransaction(tx);
      }
    },
    [address, library, privateKey],
  );

  const handleOnclickConfirmButton = useCallback(async () => {
    setIsLoading(true);
    const provider = PROVIDER[chainId];
    const valueConvert = ethers.utils.parseEther(amount.toString());
    try {
      switch (valueAssetToken) {
        case VALUE_SGT:
          if (contractTMG) {
            await contractTMG.transfer(address, valueConvert, {
              gasPrice: provider.getGasPrice(),
            });
          }
          break;
        default:
          await handleTransferNativeToken(valueConvert);
          break;
      }
      setIsLoading(false);
      dispatch(walletActions.handleSetTransactionStatus(true));
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Transfer Successful!",
          description: "Your transaction has been completed.",
        }),
      );
    } catch (error) {
      setIsLoading(false);
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong! Make sure that you have enough gas",
          type: "danger",
        }),
      );
    }
  }, [address, amount, contractTMG, valueAssetToken, dispatch, handleTransferNativeToken]);

  useEffect(() => {
    return () => {
      dispatch(walletActions.handleSetTransactionStatus(false));
    };
  }, [dispatch]);

  return (
    <Modal
      container={container}
      className="w-[435px] mx-[15px] lg:mx-[24px] px-[25px] lg:px-[70px] py-[45px] lg:py-[50px]"
    >
      {isLoading ? (
        <div className="flex justify-center mx-auto">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      ) : (
        <div className="w-full">
          <div className="text-[25px] dark:text-white flex flex-col items-center">
            <div className="text-center">{lang["confirm-send-token/title"]}</div>
            <div>{shortenAddress({ str: address, start: 10 })}</div>
          </div>
          <div className="mt-[20px] text-base w-full flex flex-col gap-[35px]">
            <div className="text-center text-[30px] dark:text-white leading-[35px] font-[700]">
              {amount} {amountToken}
            </div>
            <div className="bg-[#0000000D] dark:bg-[#FFFFFF0D] dark:text-white rounded-[10px] px-[16px] py-[10px] flex justify-between">
              <div>{lang["send-token/gas"]}</div>
              <div>
                {gas} {networkToken}
              </div>
            </div>
            <div className="flex flex-col items-center w-full gap-[10px]">
              <Button
                className="outlined-gray dark:border-[#4E5156] dark:text-[#898989] w-full h-10"
                onClick={handleOnClickReject}
              >
                {lang["confirm-send-token/reject"]}
              </Button>
              <Button
                className="contained-primary w-full h-10"
                onClick={handleOnclickConfirmButton}
              >
                {lang["button/confirm"]}
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ConfirmSendTokenModal;
