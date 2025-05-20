import { AddressZero } from "@ethersproject/constants";
import { Contract } from "@ethersproject/contracts";
import { JsonRpcSigner, Provider, Web3Provider } from "@ethersproject/providers";
import { ContractInterface, ethers } from "ethers";
import { PROVIDER } from "../constants/providers";
import { isAddress } from "./validate";

// account is not optional
function getSigner(library: Web3Provider, account: string): JsonRpcSigner {
  return library.getSigner(account).connectUnchecked();
}

// account is optional
function getProviderOrSigner(
  library: Web3Provider,
  account?: string,
): Web3Provider | JsonRpcSigner {
  return account ? getSigner(library, account) : library;
}

// account is optional
export function getContract(
  address: string,
  ABI: ContractInterface,
  library: Web3Provider,
  account?: string,
): Contract {
  if (!isAddress(address) || address === AddressZero) {
    throw Error(`Invalid "address" parameter "${address}".`);
  }

  return new Contract(address, ABI, getProviderOrSigner(library, account) as Provider);
}

export function getInternalContract(
  address: string | undefined,
  ABI: ContractInterface,
  chainId: number,
  privateKey: string | null | undefined,
) {
  const provider = PROVIDER[chainId];
  if (privateKey && address && provider) {
    const signer = new ethers.Wallet(privateKey, provider);
    return new ethers.Contract(address, ABI, signer);
  }
  return null;
}
