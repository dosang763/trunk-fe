 
import cn from "classnames";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { networkOptions } from "../../config/network";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { walletActions } from "../../features/profile/walletSlice";
import { useAppDispatch } from "../../hooks/common";
import Modal from "../bases/Modal";

export interface IConnectWalletModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    isRequireCreateAccount: boolean;
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
  };
  onCloseHandler?: () => void;
}

const ConnectWalletModal = ({
  container,
  propsState,
  onCloseHandler,
}: IConnectWalletModalProps) => {
  const { isRequireCreateAccount, bCloseBtn, bBlockClickBGCloseModal } = propsState;
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const handleClickNetwork = useCallback(
    (chainId: number) => {
      dispatch(walletActions.handleSelectChainId(chainId));
      dispatch(modalSliceActions.shiftFromQueue());
      if (!isRequireCreateAccount)
        dispatch(modalSliceActions.addToQueue({ type: "popup/select-wallet" }));
      else
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/require-create-new-wallet",
            propsState: { bCloseBtn, bBlockClickBGCloseModal },
          }),
        );
    },
    [dispatch, isRequireCreateAccount, bCloseBtn, bBlockClickBGCloseModal],
  );

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[470px] !py-14 !px-16"
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
    >
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/select-network"]}
        </div>
        <div className="mt-9 w-full">
          {networkOptions.map((network, index) => {
            return (
              <div
                className={cn(
                  "flex flex-row items-center p-4 mt-3",
                  "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                  "rounded-xl text-base cursor-pointer dark:text-white",
                )}
                key={index}
                onClick={() => handleClickNetwork(network.chainId)}
              >
                <div className="w-[26px] h-[26px]">{network.icon}</div>
                <div className="ml-[10px]">{network.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};

export default ConnectWalletModal;
