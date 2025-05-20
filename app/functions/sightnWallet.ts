import BigNumber from "bignumber.js";
import { ethers } from "ethers";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { passwordForEncrypt } from "../constants/key";
import { PROVIDER, web3 } from "../constants/providers";
import { WalletSelections } from "../constants/walletSelection";

export interface IEncrypt {
  address: string;
  crypto: {
    cipher: string;
    cipherparams: {
      iv: string;
    };
    ciphertext: string;
    kdf: string;
    kdfparams: {
      dklen: number;
      n: number;
      p: number;
      r: number;
      salt: string;
    };
    mac: string;
  };
  id: string;
  version: number;
}

export interface IDecrypt {
  address: string;
  privateKey: string;
}

// ENCRYPT WITH web3
export const encrypt = (plaintext: string): IEncrypt | string => {
  if (!passwordForEncrypt) return "";
  const encrypted = web3.eth.accounts.encrypt(plaintext, passwordForEncrypt);
  return encrypted;
};

// DECRYPT WITH web3
export const decrypt = (ciphertext: IEncrypt): IDecrypt => {
  if (!passwordForEncrypt || !ciphertext)
    return {
      address: "",
      privateKey: "",
    };
  const decrypted = web3.eth.accounts.decrypt(ciphertext, passwordForEncrypt);
  return decrypted;
};

export const updateListAccountStorage = (encryptedPrivateKey: IEncrypt | string) => {
  if (!encryptedPrivateKey) return;
  const listAccountStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountStorage);
  if (listAccountStorage) {
    const listAccount = JSON.parse(listAccountStorage);
    listAccount.push(encryptedPrivateKey);
    localStorage.setItem(LOCAL_STORAGE_KEYS.listAccountStorage, JSON.stringify(listAccount));
  } else {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.listAccountStorage,
      JSON.stringify([encryptedPrivateKey]),
    );
  }
};

export const updateListAccountOfAllEmail = (encryptedPrivateKey: IEncrypt | string, id: number) => {
  if (!encryptedPrivateKey || !id) return;
  const listAccountOfAllEmail = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountOfAllEmail);
  if (listAccountOfAllEmail) {
    const listAccounts = JSON.parse(listAccountOfAllEmail);
    if (listAccounts[id]) {
      listAccounts[id].push(encryptedPrivateKey);
    } else {
      listAccounts[id] = [encryptedPrivateKey];
    }
    localStorage.setItem(LOCAL_STORAGE_KEYS.listAccountOfAllEmail, JSON.stringify(listAccounts));
  } else {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.listAccountOfAllEmail,
      JSON.stringify({ [id]: [encryptedPrivateKey] }),
    );
  }
};

export const createNewAccountSightnWallet = (privateKey: string, id: number) => {
  const encryptedPrivateKey = encrypt(privateKey);
  // updateListAccountStorage(encryptedPrivateKey);
  updateListAccountOfAllEmail(encryptedPrivateKey, id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
  localStorage.setItem(LOCAL_STORAGE_KEYS.currentAccount, JSON.stringify(encryptedPrivateKey));
  localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.SIGHTNWALLET);
};

export const importNewAccountSightnWallet = (privateKey: string, id: number) => {
  const encryptedPrivateKey = encrypt(privateKey);
  // updateListAccountStorage(encryptedPrivateKey);
  updateListAccountOfAllEmail(encryptedPrivateKey, id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
  localStorage.setItem(LOCAL_STORAGE_KEYS.currentAccount, JSON.stringify(encryptedPrivateKey));
  localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.SIGHTNWALLET);
};

export const getGasFee = async (chainId: number, gasLimit: ethers.BigNumber) => {
  const provider = PROVIDER[chainId];
  const gasPrice = await provider.getGasPrice();
  const gasFeeInWei = gasPrice.mul(gasLimit);
  return BigNumber(gasFeeInWei.toString())
    .div(10 ** 18)
    .toNumber();
}; //(gasPrice * gasLimit) / 10^18
