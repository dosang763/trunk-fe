import { useWeb3React } from "@web3-react/core";
import cn from "classnames";
import { ethers } from "ethers";
import { BaseHTMLAttributes, useCallback, useContext, useRef } from "react";
import { useDisconnect } from "wagmi";
import AppContext from "../../contexts/AppContext";
import { accountSliceActions } from "../../features/account/account";
import { contractActions } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { createNewAccountSightnWallet } from "../../functions/sightnWallet";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import Modal from "../bases/Modal";
import LoadingIcon from "../icons/LoadingIcon";

export interface IConfirmCreateAccountModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
  };
}

const ConfirmCreateAccountModal = ({ container, propsState }: IConfirmCreateAccountModalProps) => {
  const { bCloseBtn, bBlockClickBGCloseModal } = propsState;
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const { myProfile } = useAppSelector((state) => state.profile);
  const { disconnect } = useDisconnect();
  const { deactivate } = useWeb3React();

  const rfIsCreating = useRef<boolean>(false);

  const handleClickCancel = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    if (bBlockClickBGCloseModal)
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/require-create-new-wallet",
          propsState: { bCloseBtn, bBlockClickBGCloseModal },
        }),
      );
  }, [dispatch, bCloseBtn, bBlockClickBGCloseModal]);

  const handleClickConfirm = useCallback(() => {
    if (rfIsCreating.current || !myProfile.userProfile) return;
    rfIsCreating.current = true;
    const wallet = ethers.Wallet.createRandom();
    createNewAccountSightnWallet(wallet.privateKey, myProfile.userProfile.id);
    dispatch(accountSliceActions.changeAccount(wallet.privateKey));
    dispatch(contractActions.handleActivate(true));
    dispatch(modalSliceActions.shiftFromQueue());
    deactivate();
    disconnect();
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/create-new-wallet",
        propsState: {
          publicKey: wallet.address,
          privateKey: wallet.privateKey,
          bCloseBtn,
          bBlockClickBGCloseModal,
        },
      }),
    );
  }, [dispatch, bCloseBtn, bBlockClickBGCloseModal, myProfile.userProfile, deactivate, disconnect]);

  return (
    <Modal
      container={container}
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
      className="w-[470px] !py-14 !px-16"
    >
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/create-wallet"]}
        </div>
        <div className="mt-9 w-full">
          <div
            className={cn(
              "mb-9 flex flex-row items-center p-4 mt-3 justify-center",
              "dark:border-none",
              "text-lg dark:text-white text-center",
            )}
          >
            {lang["msg/no-account-exist"]}
          </div>
          <div
            className={cn(
              "flex flex-row items-center p-4 mt-3 justify-center h-10",
              "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
              "rounded-xl text-base cursor-pointer dark:text-white",
            )}
            onClick={() => handleClickCancel()}
          >
            {lang["button/cancel"]}
          </div>
          <div
            className={cn(
              "flex flex-row items-center p-4 mt-3 justify-center bg-[#D72E33] h-10 mt-6",
              "border-[2px] border-black/10 dark:border-none",
              "rounded-xl text-base cursor-pointer text-white",
            )}
            onClick={() => handleClickConfirm()}
          >
            {rfIsCreating.current && (
              <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                <LoadingIcon className="fill-icon animate-spin" />
              </div>
            )}
            {rfIsCreating.current ? lang["button/confirming"] : lang["button/confirm"]}
          </div>
        </div>
      </div>
    </Modal>
  );
};
export default ConfirmCreateAccountModal;
