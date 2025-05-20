import { Web3Provider } from "@ethersproject/providers";
import { useWeb3React } from "@web3-react/core";
import { Web3ReactContextInterface } from "@web3-react/core/dist/types";
import { useMemo, useState } from "react";
import { SUPPORTED_CHAIN } from "../config/network";
import { PROVIDER } from "../constants/providers";
import { publicAddressFromPrivateAddress } from "../utils/format";
import { useAppSelector } from "./common";
import { useChainId } from "./useContract";
import { useCurrentAccount } from "./useCurrentAccount";
import { useAccount } from "wagmi";

export interface IWeb3ReactContext extends Web3ReactContextInterface {
  chainId: number;
  isConnected: boolean;
  isSupportedNetwork: boolean;
}

export interface IConnectWallet {
  account: null | string | undefined;
  chainId: number;
  isConnected: boolean;
  isSupportedNetwork: boolean;
  library?: any;
  privateKey?: string | null | undefined;
}

export const useWeb3Activity = (): IWeb3ReactContext => {
  const context = useWeb3React<Web3Provider>();
  const chainId = useChainId();
  const { isConnected } = useAppSelector((state) => state.contract);

  return {
    ...context,
    chainId,
    isConnected: !!isConnected,
    isSupportedNetwork: SUPPORTED_CHAIN.includes(chainId),
  };
};

export const useConnectWallet = (): IConnectWallet => {
  let publicKey = "";
  const contextWeb3 = useWeb3Activity();
  const {
    account: accountContext,
    chainId: chainIdContext,
    isSupportedNetwork: isSupportedNetworkContext,
    library: libraryContext,
    isConnected,
  } = contextWeb3;

  const { address } = useAccount();

  const { privateKey: currentAccount } = useCurrentAccount();
  if (currentAccount) {
    publicKey = publicAddressFromPrivateAddress(currentAccount);
  }
  const { selectedChain } = useAppSelector((state) => state.wallet);

  const [account, setAccount] = useState<string | null | undefined>(
    publicKey ? publicKey : accountContext,
  );
  const [chainId, setChainId] = useState<number>(selectedChain ? selectedChain : chainIdContext);
  const [isSupportedNetwork, setIsSupportedNetwork] = useState<boolean>(false);
  const [library, setLibrary] = useState<any>(libraryContext);
  const [privateKey, setPrivateKey] = useState<string | null | undefined>(currentAccount);

  useMemo(() => {
    if (!currentAccount) {
      setAccount(accountContext || address);
      setChainId(chainIdContext);
      setIsSupportedNetwork(isSupportedNetworkContext);
      setLibrary(libraryContext);
      setPrivateKey(null);
    } else {
      setAccount(publicKey);
      setChainId(selectedChain);
      setIsSupportedNetwork(SUPPORTED_CHAIN.includes(selectedChain));
      setLibrary(PROVIDER[chainId]);
      setPrivateKey(currentAccount);
    }
  }, [
    currentAccount,
    selectedChain,
    accountContext,
    chainIdContext,
    isSupportedNetworkContext,
    libraryContext,
    publicKey,
    chainId,
    address,
  ]);

  return {
    account,
    privateKey,
    chainId,
    isSupportedNetwork,
    library,
    isConnected,
  };
};
