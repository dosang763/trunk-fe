export type TDirection = "ASC" | "DESC";

export enum EnumRarity {
  common = "0",
  rare = "1",
  unique = "2",
  heroic = "3",
  legendary = "4",
}

export type TCharacterQuery = {
  limit?: number;
  page?: number;
  keyword?: string;
  direction?: TDirection;
  minPrice?: string | number;
  maxPrice?: string | number;
  minAverageEarning?: string | number;
  maxAverageEarning?: string | number;
  rarity?: string | Array<string>;
  mintCount?: string;
  tokenEarning?: string;
};

export type TEquipmentQuery = {
  limit?: number;
  page?: number;
  keyword?: string;
  minPrice?: string | number;
  maxPrice?: string | number;
  minLevel?: string | number;
  maxLevel?: string | number;
  slot?: string | Array<string>;
  direction?: TDirection;
};

export type TBadgeQuery = {
  limit?: number;
  page?: number;
  keyword?: string;
  direction?: TDirection;
  minPrice?: string | number;
  maxPrice?: string | number;
};

export type TSuggestQuery = {
  keyword?: string;
  type?: string;
};

export type TBadge = {
  id: number;
  name: string;
  imageUrl: string;
  requirementAmount: number;
  requirementType: string;
  benefitAmount: number;
  benefitType: string;
  claimCost: string;
  costToken: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  nft: {
    id: number;
    tokenId: number;
    chainId: number;
    type: string;
    token: string;
    price: string;
    imageUrl: string;
    onSale: boolean;
    availableOffer: boolean;
    createdAt: Date;
    updatedAt: Date;
    thumbnailUrl: string;
  };
};

export type TCharacter = {
  id: number;
  name: string;
  rarity: string;
  mintCount: number;
  totalCount: number;
  totalEarning: number;
  averageEarning: number;
  typeTokenEarning: string;
  focus: number;
  memory: number;
  luck: number;
  endurance: number;
  level: number;
  createdAt: Date;
  updatedAt: Date;
  nft: {
    id: number;
    tokenId: number;
    chainId: number;
    type: string;
    token: string;
    price: string;
    imageUrl: string;
    onSale: boolean;
    availableOffer: boolean;
    createdAt: Date;
    updatedAt: Date;
    thumbnailUrl: string;
  };
};

export type TEquipment = {
  id: number;
  itemType: string;
  level: number;
  bonus: number;
  createdAt: Date;
  updatedAt: Date;
  nft: {
    id: number;
    userId: number;
    tokenId: number;
    chainId: number;
    type: string;
    token: string;
    price: string;
    imageUrl: string;
    onSale: boolean;
    availableOffer: boolean;
    createdAt: Date;
    updatedAt: Date;
    status?: string;
    thumbnailUrl: string;
  };
};

export type TBadgeReturns = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
  data: TBadge[];
};

export type TCharacterReturns = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
  data: TCharacter[];
};

export type TEquipmentReturns = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
  data: TEquipment[];
};

export type TSuggestReturns = {
  data?: Array<number | string>;
  ids?: Array<number | string>;
  names?: Array<number | string>;
};

export type TMarketFee = {
  marketFee: number | string;
  creatorFee: number | string;
};

export type TMarketFeeReturns = {
  data: TMarketFee;
};
