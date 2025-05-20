import cn from "classnames";
import { BaseHTMLAttributes, useCallback, useContext, useRef, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { IEncrypt } from "../../functions/sightnWallet";
import { useAppDispatch } from "../../hooks/common";
import { publicAddressFromPrivateAddress } from "../../utils/format";
import { Button } from "../bases/Button";
import { Input } from "../bases/Input";
import Modal from "../bases/Modal";

export interface IImportAccountModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
    popupAfterCancel?: boolean;
  };
}

const ImportAccountModal = ({ container, propsState }: IImportAccountModalProps) => {
  const { bCloseBtn, bBlockClickBGCloseModal, popupAfterCancel } = propsState;
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const inputRef = useRef<HTMLInputElement>(null);
  const [privateKey, setPrivateKey] = useState<string>("");
  const [errorMsg, setErrMsg] = useState<string>("");

  const validatePrivateKey = useCallback((value: string) => {
    try {
      const valueSplit = value.split("");
      if (valueSplit[0] !== "0" || valueSplit[1] !== "x") {
        value = `0x${value}`;
      }
      setPrivateKey(value);
      const publicKey = publicAddressFromPrivateAddress(value).toLowerCase();
      const listAccountStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountStorage);
      if (!listAccountStorage) {
        setErrMsg("");
        return;
      }
      const listAccount = JSON.parse(listAccountStorage);
      const accounts = listAccount.filter(
        (account: IEncrypt) => `0x${account.address}` === publicKey,
      );
      if (!accounts.length) setErrMsg("");
      else setErrMsg("Account is exists");
    } catch (e) {
      setErrMsg("Invalid Private Key");
    }
  }, []);

  const handleOnImportChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement> | undefined) => {
      const value = e ? e.target.value : "";
      validatePrivateKey(value);
    },
    [validatePrivateKey],
  );

  const handleOnKeyUpChanged = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.code === "Enter" || e.keyCode === 13) {
        inputRef.current?.blur();
      }
    },
    [inputRef],
  );

  const handleClickImport = useCallback(() => {
    if (privateKey === "" || errorMsg) return;
    dispatch(
      modalSliceActions.switchTo({
        type: "popup/confirm-import-account",
        propsState: {
          privateKey,
          bCloseBtn,
          bBlockClickBGCloseModal,
          popupAfterCancel,
        },
      }),
    );
  }, [privateKey, dispatch, bCloseBtn, bBlockClickBGCloseModal, errorMsg, popupAfterCancel]);

  const handleCancelImportAccount = useCallback(() => {
    dispatch(
      popupAfterCancel
        ? modalSliceActions.switchTo({
            type: "popup/require-create-new-wallet",
            propsState: { bCloseBtn, bBlockClickBGCloseModal },
          })
        : modalSliceActions.shiftFromQueue(),
    );
  }, [bCloseBtn, bBlockClickBGCloseModal, dispatch, popupAfterCancel]);

  return (
    <Modal
      container={container}
      className="w-[470px] px-[25px] lg:!py-14 lg:!px-16"
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
    >
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/import-account"]}
        </div>
        <div className="mt-9 w-full">
          <h5 className="font-normal text-start text-sm tex-black dark:text-white mb-[4px]">
            {lang["msg/import-private-key"]}
          </h5>
          <div className={cn("relative justify-self-end self-center w-full")}>
            <Input
              type="text"
              ref={inputRef}
              className={cn("w-full")}
              placeholder={lang["comp/wallet-address"]}
              value={privateKey}
              onChange={handleOnImportChange}
              onKeyUp={handleOnKeyUpChanged}
              maxLength={100}
            />
          </div>
          <div className="text-main text-h9  h-[20px] text-right">{errorMsg}</div>
          <Button
            onClick={handleCancelImportAccount}
            className="contained-default w-full mt-8 fill-secondary-btn h-10 rounded-[10px]"
          >
            <div className="ml-2">{lang["button/cancel"]}</div>
          </Button>
          <div
            className={cn(
              "flex flex-row items-center p-4 justify-center mt-[10px] h-10 ",
              "border-[2px] border-black/10 dark:border-none bg-[#D72E33]",
              "rounded-xl text-base cursor-pointer text-white",
            )}
            onClick={() => handleClickImport()}
          >
            {lang["button/import"]}
          </div>
        </div>
      </div>
    </Modal>
  );
};
export default ImportAccountModal;
