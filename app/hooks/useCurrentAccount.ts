import { useMemo } from "react";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { WalletSelections } from "../constants/walletSelection";
import { accountSliceActions } from "../features/account/account";
import { decrypt } from "../functions/sightnWallet";
import { useAppDispatch, useAppSelector } from "./common";

export interface ICurrentAccount {
  privateKey: string;
}

export const useCurrentAccount = (): ICurrentAccount => {
  const dispatch = useAppDispatch();
  const { account } = useAppSelector((state) => state.account);
  let privateKey = account;
  useMemo(() => {
    if (privateKey === "") {
      const typeWallet = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
      if (typeWallet === WalletSelections.SIGHTNWALLET) {
        const currentAccountStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.currentAccount);
        if (currentAccountStorage) {
          const decryptPrivateKey = decrypt(JSON.parse(currentAccountStorage));
          if (!decryptPrivateKey) privateKey = decryptPrivateKey;
          else privateKey = decryptPrivateKey.privateKey;
          dispatch(accountSliceActions.changeAccount(privateKey));
        }
      }
    }
  }, [dispatch]);
  return { privateKey };
};
