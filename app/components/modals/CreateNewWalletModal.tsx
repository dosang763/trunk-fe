import cn from "classnames";
import { publicEncrypt } from "crypto";
import { BaseHTMLAttributes, useCallback, useContext, useState } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import useCopyClipboard from "../../hooks/useCopyToClipboard";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Tooltip from "../bases/Tooltip";
import CopyIcon from "../icons/CopyIcon";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";

export interface ICreateNewWalletModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    publicKey: string;
    privateKey: string;
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
  };
}

const CreateNewWalletModal = ({ container, propsState }: ICreateNewWalletModalProps) => {
  const { publicKey, privateKey, bCloseBtn, bBlockClickBGCloseModal } = propsState;
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const dispatch = useAppDispatch();

  const { lang } = useContext(AppContext).state;
  const [isCopy, staticCopy] = useCopyClipboard();
  const [isCopyPrivateKey, setIsCopyPrivateKey] = useState<boolean>(false);

  const encryptData = useCallback((text: string, publicKey: string) => {
    if (publicKey) {
      const encrypted = publicEncrypt(publicKey, Buffer.from(text));
      return encrypted.toString("base64");
    }
  }, []);

  const handleSendPrivateKeyOnClick = useCallback(() => {
    if (!userProfile?.email) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Send Private Key Error",
          description: "Make sure that you have email",
          type: "danger",
        }),
      );
      return;
    }
    const message = {
      wallet: publicKey,
      pvk: privateKey,
    };
    const encryptedMessage = encryptData(
      JSON.stringify(message),
      process.env.NEXT_PUBLIC_ENCRYPT_KEY || "",
    );
    if (bBlockClickBGCloseModal) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        modalSliceActions.addToQueueAtBegin({
          type: "popup/confirm-send-private-key",
          propsState: {
            privateKey: privateKey,
            email: userProfile?.email,
            signature: encryptedMessage,
            publicKey,
            bCloseBtn,
            bBlockClickBGCloseModal,
          },
        }),
      );
    } else {
      dispatch(
        modalSliceActions.switchTo({
          type: "popup/confirm-send-private-key",
          propsState: {
            privateKey: privateKey,
            email: userProfile?.email,
            signature: encryptedMessage,
            publicKey,
            bCloseBtn,
            bBlockClickBGCloseModal,
          },
        }),
      );
    }
  }, [
    encryptData,
    publicKey,
    privateKey,
    userProfile,
    dispatch,
    bCloseBtn,
    bBlockClickBGCloseModal,
  ]);

  const handleOnClickConfirm = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    setIsCopyPrivateKey(false);
  }, [dispatch]);

  const handleCopyClicked = useCallback(
    (key: string) => {
      staticCopy(key || "");
      setIsCopyPrivateKey(true);
    },
    [staticCopy],
  );

  return (
    <Modal
      container={container}
      className="mx-[15px] lg:mx-[25px] pt-[45px] px-[25px] pb-[50px] lg:pt-[50px] lg:px-[70px] lg:pb-[60px]"
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
    >
      <div className="max-w-[345px] lg:max-w-[350px] w-[100%]">
        <div className="text-center text-[22px] lg:text-[25px] leading-[35px] mb-[30px] font-[600] dark:text-white">
          {lang["create-wallet/title"]}
        </div>
        <div className="text-[16px] leading-[18px] font-[600] mb-[10px] dark:text-white">
          <div className="flex gap-[10px] items-center">
            {lang["create-wallet/your-public-key"]}
            <div
              className="p-[10px] w-[35px] h-[35px] bg-[#0000000D] dark:bg-[#FFFFFF0D] rounded-[10px] flex items-center justify-center cursor-pointer"
              onClick={() => staticCopy(publicKey || "")}
            >
              <Tooltip
                message={isCopy ? "Copied!" : "Copy to clipboard"}
                className="whitespace-nowrap"
                positionY="right"
              >
                <CopyIcon fillColor="#D72E33" />
              </Tooltip>
            </div>
          </div>
        </div>
        <div className="flex gap-[10px] mb-[20px]">
          <div className="text-[14px] text-[#00000066] leading-[22px] word-break dark:text-[#FFFFFF66] truncate">
            {publicKey}
          </div>
        </div>
        <div className="text-[16px] leading-[18px] font-[600] mb-[10px] dark:text-white">
          <div className="flex gap-[10px] items-center">
            {lang["create-wallet/your-private-key"]}
            <div
              className="p-[10px] w-[35px] h-[35px] bg-[#0000000D] dark:bg-[#FFFFFF0D] rounded-[10px] flex items-center justify-center cursor-pointer"
              onClick={() => handleCopyClicked(privateKey)}
            >
              <Tooltip
                message={isCopy ? "Copied!" : "Copy to clipboard"}
                className="whitespace-nowrap"
                positionY="right"
              >
                <CopyIcon fillColor="#D72E33" />
              </Tooltip>
            </div>
          </div>
        </div>
        <div className="text-[14px] text-[#00000066] leading-[22px] mb-[30px] lg:mb-[35px] word-break dark:text-[#FFFFFF66] truncate">
          {privateKey}
        </div>
        <div className="mb-[30px]">
          <ul className="flex flex-col text-[#E42D25] text-[14px] gap-3 list-disc pl-[21px]">
            <li>{lang["create-wallet/description"]}</li>
            <li>{lang["create-wallet/reminder"]}</li>
          </ul>
        </div>
        <div className="flex sm:flex-row items-center gap-[10px]">
          <Button
            className={cn(
              "flex-1 h-[50px] lg:h-auto outlined-gray !whitespace-normal lg:!whitespace-nowrap text-[12px] text-[#E42D25] leading-[16px] font-[600] lg:px-[13px] py-[8px] border-[1.5px] dark:border-[2px] border-[#E42D25] rounded-[6px]",
              isCopyPrivateKey ? "bg-[#E42D25] text-[#FFFFFF]" : "",
            )}
            onClick={() => handleCopyClicked(privateKey)}
          >
            {lang["create-wallet/copy-private-key"]}
          </Button>
          <p className="text-[14px] leading-[18px] dark:text-white">{lang["create-wallet/or"]}</p>
          <Button
            onClick={handleSendPrivateKeyOnClick}
            className={cn(
              "flex-1 h-[50px] lg:h-auto outlined-gray !whitespace-normal lg:!whitespace-nowrap text-[12px] text-[#E42D25] leading-[16px] font-[600] lg:px-[13px] py-[8px] border-[1.5px] dark:border-[2px] border-[#E42D25] rounded-[6px]",
            )}
          >
            {lang["create-wallet/send-private-key"]}
          </Button>
        </div>
        <div className="h-[15px] mt-[25px] text-[#D72E33] font-[600] text-[14px] leading-[18px] text-center mb-[10px]">
          {bBlockClickBGCloseModal
            ? isCopyPrivateKey
              ? lang["create-wallet/warning-message"]
              : " "
            : lang["create-wallet/warning-message"]}
        </div>
        <Button
          onClick={handleOnClickConfirm}
          className="contained-primary w-full rounded-[10px] !leading-[22px]"
          disabled={bBlockClickBGCloseModal ? !isCopyPrivateKey : false}
        >
          {lang["button/confirm"]}
        </Button>
      </div>
    </Modal>
  );
};

export default CreateNewWalletModal;
