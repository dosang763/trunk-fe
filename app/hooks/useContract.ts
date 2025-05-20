import { Web3Provider } from "@ethersproject/providers";
import { useWeb3React } from "@web3-react/core";
import { Contract, ContractInterface, ethers } from "ethers";
import { useMemo } from "react";
import ERC20_PERMIT_ABI from "../../docs/abi/erc20-permit";
import NFT_BADGE_ABI from "../../docs/abi/NFTBadge";
import NFT_EQUIPMENT_ABI from "../../docs/abi/NFTEquipment";
import NFT_CHARACTER_ABI from "../../docs/abi/NTFCharacter";
import TMG_TOKEN_ABI from "../../docs/abi/TMGToken";
import TOOMICS_ABI from "../../docs/abi/Toomics";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { DEFAULT_CHAIN_ID } from "../config/network";
import {
  NFT_BADGE_ADDRESS,
  NFT_CHARACTER_ADDRESS,
  NFT_EQUIPMENT_ADDRESS,
  TMG_ADDRESS,
  TOOMICS_ADDRESS,
} from "../constants/contractAddress";
import { WalletSelections } from "../constants/walletSelection";
import { getContract, getInternalContract } from "../functions/contract";
import { IWeb3ReactContext } from "./useWeb3Activity";

export const getProvider = (library: Web3Provider, fullNode?: string) => {
  const provider = ethers.getDefaultProvider(fullNode);

  return { ...library, provider };
};

export const useChainId = () => {
  const { chainId } = useWeb3React();
  return chainId || DEFAULT_CHAIN_ID;
};

export function useContract<T extends Contract = Contract>(
  addressOrAddressMap: string | { [chainId: number]: string } | undefined,
  ABI: ContractInterface,
  context: IWeb3ReactContext,
  fullNode?: string,
  withSignerIfPossible = true
): T | null {
  const { library, account, chainId } = context;
  const { provider } = getProvider(library, fullNode);
  return useMemo(() => {
    if (!provider && !library) return null;
    if (!addressOrAddressMap || !ABI || !chainId) return null;
    let address: string | undefined;
    if (typeof addressOrAddressMap === "string") address = addressOrAddressMap;
    else address = addressOrAddressMap[chainId];
    if (!address) return null;
    try {
      return getContract(
        address,
        ABI,
        provider && fullNode ? (provider as Web3Provider) : library,
        withSignerIfPossible && account ? account : undefined
      );
    } catch (error) {
      return null;
    }
  }, [
    provider,
    library,
    addressOrAddressMap,
    ABI,
    chainId,
    fullNode,
    withSignerIfPossible,
    account,
  ]) as T;
}

export const useTokenExternalContract = (
  context: IWeb3ReactContext,
  tokenAddress?: string,
  fullNode?: string,
  withSignerIfPossible?: boolean
) => {
  return useContract(tokenAddress, ERC20_PERMIT_ABI, context, fullNode, withSignerIfPossible);
};

export const useTokenERC20PermitExternalContract = (
  context: IWeb3ReactContext,
  tokenAddress?: string,
  fullNode?: string,
  withSignerIfPossible?: boolean
) => {
  return useContract(tokenAddress, ERC20_PERMIT_ABI, context, fullNode, withSignerIfPossible);
};

export const useToomicsExternalContract = (
  context: IWeb3ReactContext,
  fullNode?: string
): Contract | null => {
  const address: string | undefined = TOOMICS_ADDRESS[context.chainId];

  return useContract(address, TOOMICS_ABI, context, fullNode);
};

export const useBadgeExternalContract = (
  context: IWeb3ReactContext,
  fullNode?: string
): Contract | null => {
  const address: string | undefined = NFT_BADGE_ADDRESS[context.chainId];
  return useContract(address, NFT_BADGE_ABI, context, fullNode);
};

export const useCharacterExternalContract = (
  context: IWeb3ReactContext,
  fullNode?: string
): Contract | null => {
  const address: string | undefined = NFT_CHARACTER_ADDRESS[context.chainId];
  return useContract(address, NFT_CHARACTER_ABI, context, fullNode);
};

export const useEquipmentExternalContract = (
  context: IWeb3ReactContext,
  fullNode?: string
): Contract | null => {
  const address: string | undefined = NFT_EQUIPMENT_ADDRESS[context.chainId];
  return useContract(address, NFT_EQUIPMENT_ABI, context, fullNode);
};

export const useTMGExternalContract = (
  context: IWeb3ReactContext,
  fullNode?: string
): Contract | null => {
  const address: string | undefined = TMG_ADDRESS[context.chainId];
  return useContract(address, TMG_TOKEN_ABI, context, fullNode);
};

export const useTokenContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined,
  tokenAddress?: string,
  fullNode?: string,
  withSignerIfPossible?: boolean
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useTokenExternalContract(contextWeb3, tokenAddress, fullNode, withSignerIfPossible);
    }
    case WalletSelections.SIGHTNWALLET: {
      return useTokenInternalContract(chainId, privateKey, tokenAddress);
    }
    default: {
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useTokenERC20PermitContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined,
  tokenAddress?: string,
  fullNode?: string,
  withSignerIfPossible?: boolean
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useTokenERC20PermitExternalContract(
        contextWeb3,
        tokenAddress,
        fullNode,
        withSignerIfPossible
      );
    }
    case WalletSelections.SIGHTNWALLET: {
      return useTokenERC20PermitInternalContract(chainId, privateKey, tokenAddress);
    }
    default: {
      // eslint-disable-next-line no-console
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useToomicsContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useToomicsExternalContract(contextWeb3);
    }
    case WalletSelections.SIGHTNWALLET: {
      return useToomicsInternalContract(chainId, privateKey);
    }
    default: {
      // eslint-disable-next-line no-console
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useBadgeContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useBadgeExternalContract(contextWeb3);
    }
    case WalletSelections.SIGHTNWALLET: {
      return useBadgeInternalContract(chainId, privateKey);
    }
    default: {
      // eslint-disable-next-line no-console
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useCharacterContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useCharacterExternalContract(contextWeb3);
    }
    case WalletSelections.SIGHTNWALLET: {
      return useCharacterInternalContract(chainId, privateKey);
    }
    default: {
      // eslint-disable-next-line no-console
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useEquipmentContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useEquipmentExternalContract(contextWeb3);
    }
    case WalletSelections.SIGHTNWALLET: {
      return useEquipmentInternalContract(chainId, privateKey);
    }
    default: {
      // eslint-disable-next-line no-console
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useTMGContract = (
  contextWeb3: IWeb3ReactContext,
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  switch (walletSelected) {
    case WalletSelections.METAMASK: {
      return useTMGExternalContract(contextWeb3);
    }
    case WalletSelections.SIGHTNWALLET: {
      return useTMGInternalContract(chainId, privateKey);
    }
    default: {
      // eslint-disable-next-line no-console
      console.error("Invalid type wallet !!!!");
      return null;
    }
  }
};

export const useTokenInternalContract = (
  chainId: number,
  privateKey: string | null | undefined,
  tokenAddress?: string
): Contract | null => {
  return getInternalContract(tokenAddress, ERC20_PERMIT_ABI, chainId, privateKey);
};

export const useTokenERC20PermitInternalContract = (
  chainId: number,
  privateKey: string | null | undefined,
  tokenAddress?: string
): Contract | null => {
  return getInternalContract(tokenAddress, ERC20_PERMIT_ABI, chainId, privateKey);
};

export const useToomicsInternalContract = (
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  return getInternalContract(TOOMICS_ADDRESS[chainId], TOOMICS_ABI, chainId, privateKey);
};

export const useBadgeInternalContract = (
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  return getInternalContract(NFT_BADGE_ADDRESS[chainId], NFT_BADGE_ABI, chainId, privateKey);
};

export const useCharacterInternalContract = (
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  return getInternalContract(
    NFT_CHARACTER_ADDRESS[chainId],
    NFT_CHARACTER_ABI,
    chainId,
    privateKey
  );
};

export const useEquipmentInternalContract = (
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  return getInternalContract(
    NFT_EQUIPMENT_ADDRESS[chainId],
    NFT_EQUIPMENT_ABI,
    chainId,
    privateKey
  );
};

export const useTMGInternalContract = (
  chainId: number,
  privateKey: string | null | undefined
): Contract | null => {
  return getInternalContract(TMG_ADDRESS[chainId], TMG_TOKEN_ABI, chainId, privateKey);
};
