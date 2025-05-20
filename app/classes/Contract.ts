import { TCollectionType } from "./User";

export enum ETypeUpdateRequest {
  TOKEN_RT = "0",
  TOKEN_GT = "1",
  NFT = "2",
}

export type TRequestWithdrawArgs = {
  type: "0" | "1" | "2";
  amount?: number | string;
  nftIds?: string[] | number[];
  chainId?: number;
};

export type TRequestWithdrawWebtoonAuthorArgs = {
  amount?: number | string;
  chainId?: number;
};

export type TWithdrawNftArgs = {
  withdrawRequestId: number | string;
  userWalletAddress: string;
};

export type TWithdrawTokenArgs = {
  chainId?: number;
  withdrawRequestId: number | string;
  userWalletAddress: string;
};

export type TWithdrawTokenContractArgs = {
  amount: string;
  nonce: number;
  signature: string;
  tokenAddress: string;
  userId: number;
  withdrawRequestId: number;
};

export type TWithdrawTokenArgsReturn = {
  data: TWithdrawTokenContractArgs;
};

export type TWithdrawNftContractArgs = {
  signature: string;
  nonce: number;
  userId: number;
  withdrawRequestId: number;
  localIds: number[];
  nftAddress: string;
  tokenIds: number[];
};

export type TWithdrawNftArgsReturn = {
  data: TWithdrawNftContractArgs;
};

export type TContract = TCollectionType | "toomics" | "tmg" | "token" | "tokenERC20Permit";
export type TWagmiActions = "readContract" | "getContract" | "writeContract";
export type TWagmiParams = {
  typeContract: TContract;
  functionName?: string;
  chainId: number;
  args?: any[];
};
export type TWagmiWriteContractReturn = {
  blockHash?: `0x${string}`;
  contractAddress?: string | null;
  from?: string;
  to?: string;
  status?: "success" | "reverted";
  transactionHash?: `0x${string}`;
  transactionIndex?: number;
};
