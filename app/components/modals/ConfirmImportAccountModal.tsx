import { useWeb3React } from "@web3-react/core";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { useDisconnect } from "wagmi";
import AppContext from "../../contexts/AppContext";
import { accountSliceActions } from "../../features/account/account";
import { contractActions } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { importNewAccountSightnWallet } from "../../functions/sightnWallet";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IConfirmImportAccountModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    privateKey: string;
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
    popupAfterCancel?: boolean;
  };
}

const ConfirmImportAccountModal = ({ container, propsState }: IConfirmImportAccountModalProps) => {
  const dispatch = useAppDispatch();
  const { privateKey, bCloseBtn, bBlockClickBGCloseModal, popupAfterCancel } = propsState;
  const { lang } = useContext(AppContext).state;
  const { myProfile } = useAppSelector((state) => state.profile);
  const { disconnect } = useDisconnect();
  const { deactivate } = useWeb3React();

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/import-account",
        propsState: {
          bCloseBtn,
          bBlockClickBGCloseModal,
          popupAfterCancel,
        },
      }),
    );
  }, [dispatch, bCloseBtn, bBlockClickBGCloseModal, popupAfterCancel]);

  const handleOnClickConfirm = useCallback(() => {
    if (privateKey === "" || !myProfile.userProfile) return;
    importNewAccountSightnWallet(privateKey, myProfile.userProfile.id);
    dispatch(contractActions.handleActivate(true));
    dispatch(accountSliceActions.changeAccount(privateKey));
    dispatch(modalSliceActions.shiftFromQueue());
    deactivate();
    disconnect();
  }, [privateKey, dispatch, myProfile.userProfile, deactivate, disconnect]);

  return (
    <Modal
      container={container}
      className="pt-[50px] px-[25px] lg:px-[70px] pb-[60px]"
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
    >
      <div className="max-w-[330px] w-[100%] flex flex-col gap-[35px]">
        <div className="text-center text-[22px] lg:text-[25px] leading-[35px] font-[600] dark:text-white">
          {lang["confirm-import-account/title"]}
        </div>
        <div>
          <div className="text-[16px] leading-[18px] font-[600] mb-[10px] dark:text-white">
            {lang["create-wallet/your-private-key"]}
          </div>
          <div className="text-[14px] text-[#00000066] leading-[22px] word-break dark:text-[#FFFFFF66] truncate">
            {privateKey}
          </div>
        </div>
        <div>
          <Button
            onClick={handleClosePopup}
            className="outlined-gray dark:text-[#898989] dark:border-[#4E5156] w-full text-[#555555] !leading-[22px] font-[600] px-[13px] py-[8px] mb-[10px]"
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            onClick={handleOnClickConfirm}
            className="contained-primary w-full rounded-[10px] !leading-[22px]"
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmImportAccountModal;
