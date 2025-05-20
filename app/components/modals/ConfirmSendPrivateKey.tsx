import { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import userApi from "../../services/query/endpoints/user";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IConfirmSendPrivateKeyModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    privateKey: string;
    email: string;
    signature: string;
    publicKey?: string;
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
  };
}

const ConfirmSendPrivateKey = ({ container, propsState }: IConfirmSendPrivateKeyModalProps) => {
  const dispatch = useAppDispatch();
  const { publicKey, privateKey, email, signature, bCloseBtn, bBlockClickBGCloseModal } =
    propsState;

  const [handleSendPrivateKey, { isSuccess, isError }] = userApi.useLazySendWalletInfoQuery();

  const { lang } = useContext(AppContext).state;

  const handleOnClickConfirmSend = useCallback(() => {
    handleSendPrivateKey({
      signature,
    });
  }, [handleSendPrivateKey, signature]);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueueAtBegin({
        type: "popup/create-new-wallet",
        propsState: {
          publicKey,
          privateKey,
          bCloseBtn,
          bBlockClickBGCloseModal,
        },
      }),
    );
  }, [dispatch, bBlockClickBGCloseModal, bCloseBtn, privateKey, publicKey]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Send Mail Successful!",
          description: "Private Key Email sent. Please check your email.",
        }),
      );
    }
  }, [isSuccess, dispatch]);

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
    <Modal
      container={container}
      className="pt-[50px] px-[25px] lg:px-[70px] pb-[60px]"
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
    >
      <div className="max-w-[330px] w-[100%] flex flex-col gap-[35px]">
        <div className="text-center text-[22px] lg:text-[25px] leading-[35px] font-[600] dark:text-white">
          {lang["confirm-send-mail/title"]}
        </div>
        <div>
          <div className="text-[16px] leading-[18px] font-[600] mb-[10px] dark:text-white">
            {lang["create-wallet/your-private-key"]}
          </div>
          <div className="text-[12px] text-[#00000066] leading-[22px] word-break dark:text-[#FFFFFF66] truncate">
            {privateKey}
          </div>
        </div>
        <div>
          <div className="text-[16px] leading-[18px] font-[600] mb-[10px] dark:text-white">
            {lang["confirm-send-mail/email"]}
          </div>
          <div className="text-[14px] text-[#00000066] leading-[22px] word-break dark:text-[#FFFFFF66]">
            {email}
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
            onClick={handleOnClickConfirmSend}
            className="contained-primary w-full rounded-[10px] !leading-[22px]"
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmSendPrivateKey;
