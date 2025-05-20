import { WITHDRAW_STATUS } from "./User";

export type TMetaDataQuery = {
  address: string;
  tokenId: string;
};

export type TClaimRewardItem = {
  id: number;
  amount: string;
  chainId?: number;
  tokenType: "0" | "1" | "2";
  status: WITHDRAW_STATUS;
  firstLandMark: Date;
  secondLandMark: Date;
  thirdLandMark: Date;
  firstRate: number;
  secondRate: number;
  thirdRate: number;
  nfts:
    | null
    | {
        type: "character" | "equipment" | "badge";
        id: number;
      }[];
  webtoonAuthorsId?: number;
  approvedDate?: Date | string;
  withdrawDate?: Date | string;
  createdAt: Date | string;
  updatedAt: Date | string;
};

export type TListClaimRewardReturn = {
  data: TClaimRewardItem[];
  total: number;
  totalPage: number;
};

export type TClaimRewardWebtoonAuthorQuery = {
  page: number;
  limit: number;
  fromTime?: string;
  toTime?: string;
};
