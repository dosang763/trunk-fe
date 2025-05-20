import { useWeb3React } from "@web3-react/core";
import cn from "classnames";
import { BaseHTMLAttributes, useCallback, useContext, useEffect, useState } from "react";
import { useDisconnect } from "wagmi";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { WalletSelections } from "../../constants/walletSelection";
import AppContext from "../../contexts/AppContext";
import { accountSliceActions } from "../../features/account/account";
import { contractActions } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { IDecrypt, IEncrypt, decrypt, encrypt } from "../../functions/sightnWallet";
import { useAppDispatch } from "../../hooks/common";
import { shortenAddress } from "../../utils/format";
import Modal from "../bases/Modal";
import SiteWalletIcon from "../icons/Wallet/SiteWalletIcon";

export interface ISelectAccountSightnWalletModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

const SelectAccountSightnWalletModal = ({ container }: ISelectAccountSightnWalletModalProps) => {
  const { lang } = useContext(AppContext).state;
  const [accountOptions, setAccountOptions] = useState<IDecrypt[]>([]);
  const dispatch = useAppDispatch();
  const { disconnect } = useDisconnect();
  const { deactivate } = useWeb3React();

  const handleClickCreateNewAccount = useCallback(async () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({ type: "popup/confirm-create-account", propsState: {} }),
    );
  }, [dispatch]);

  const handleClickImportAccount = useCallback(async () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(modalSliceActions.addToQueue({ type: "popup/import-account", propsState: {} }));
  }, [dispatch]);

  const handleOnClickAccount = useCallback(
    (privateKey: string) => {
      const encryptedPrivateKey = encrypt(privateKey);
      dispatch(contractActions.handleActivate(true));
      dispatch(accountSliceActions.changeAccount(privateKey));
      localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
      localStorage.setItem(LOCAL_STORAGE_KEYS.currentAccount, JSON.stringify(encryptedPrivateKey));
      localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.SIGHTNWALLET);
      dispatch(modalSliceActions.shiftFromQueue());
      deactivate();
      disconnect();
    },
    [dispatch, deactivate, disconnect],
  );

  useEffect(() => {
    const listAccountStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountStorage);
    if (listAccountStorage) {
      const listAccount: IEncrypt[] = JSON.parse(listAccountStorage);
      const accounts: IDecrypt[] = listAccount.map((account: IEncrypt) => {
        const decryptAccount = decrypt(account);
        return {
          address: decryptAccount.address,
          privateKey: decryptAccount.privateKey,
        };
      });
      setAccountOptions(accounts);
    }
  }, []);

  return (
    <Modal container={container} className="w-[470px] h-[420px] !py-14 !px-16 scrollbar-thin">
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/choose-account"]}
        </div>
        <div className="mt-9 w-full">
          {accountOptions.length ? (
            <>
              {accountOptions.map((account, index) => {
                return (
                  <div
                    className={cn(
                      "flex flex-row items-center p-4 mt-3",
                      "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                      "rounded-xl text-base cursor-pointer dark:text-white",
                    )}
                    key={index}
                    onClick={() => handleOnClickAccount(account.privateKey)}
                  >
                    <div className="w-[26px] h-[26px] flex items-center">
                      <SiteWalletIcon />
                    </div>
                    <div className="ml-[10px]">{shortenAddress({ str: account.address })}</div>
                  </div>
                );
              })}
              {/* <h3
                                className={cn(
                                    "text-base cursor-pointer underline text-center dark:text-white mt-6"
                                )}
                                onClick={() => handleOnClickMoreAccount()}
                            >
                                {lang["button/more-account"]}
                            </h3> */}
            </>
          ) : (
            <>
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
                  "flex flex-row items-center p-4 mt-3 justify-center",
                  "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                  "rounded-xl text-base cursor-pointer dark:text-white",
                )}
                onClick={() => handleClickCreateNewAccount()}
              >
                {lang["button/create-new-account"]}
              </div>
              <div
                className={cn(
                  "flex flex-row items-center p-4 mt-3 justify-center",
                  "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                  "rounded-xl text-base cursor-pointer dark:text-white",
                )}
                onClick={() => handleClickImportAccount()}
              >
                {lang["button/import-account"]}
              </div>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default SelectAccountSightnWalletModal;
