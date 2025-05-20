import { EToken_Type, TBenefitType, TCollectionType, TUserProfile } from "./User";
import { TEquipment, TBadge } from "./Marketplace";
import { TRarity } from "./Mint";

export type TSellNftArgs = {
  id: number;
  params?: {
    price: string;
    availableOffer: boolean;
  };
};

export type TCharacter = {
  id: number;
  name: string;
  rarity: string;
  mintCount: number;
  totalCount: number;
  totalEarning: number;
  totalGTEarning: number;
  totalRTEarning: number;
  focus: number;
  memory: number;
  luck: number;
  endurance: number;
  level: number;
  finishLevelUpAt: number | string | Date;
  equipments: Array<TEquipment>;
  createdAt: Date;
  updatedAt: Date;
};

export type TNftCharacter = {
  character?: TCharacter;
  config?: {
    averageEarning: number;
    giftBoxDropChance: number;
    readingTimeRequired: number;
    staminaDecayRate: number;
    tokenTypeEarning: EToken_Type;
  };
  nft?: TNft;
  user?: TUserProfile;
};

export type TNftCharacterReturns = {
  data: TNftCharacter;
};

export type TNft = {
  id: number;
  tokenId: number;
  chainId: number;
  type: string;
  token: string;
  price: string;
  imageUrl: string;
  thumbnailUrl: string;
  availableOffer: boolean;
  userId: number;
  withdrawStatus: string;
  createdAt: Date;
  updatedAt: Date;
  status: TNftStatus;
  deletedAt?: Date;
};

export type TNftCharacterEquipment = {
  id: number;
  chainId: number;
  createdAt: string;
  userId: number;
  imageUrl: string;
};

export type TCharacterEquipment = {
  id: number;
  name: string;
  rarity: keyof TRarity;
  minCount: number;
  nft: TNftCharacterEquipment;
};

export type TNftEquipment = {
  equipment?: {
    id: number;
    itemType: string;
    level: number;
    bonus: number;
    createdAt: Date;
    updatedAt: Date;
    character: TCharacterEquipment;
  };
  itemConfig?: {
    id: number;
    itemType: string;
    level: number;
    minimumBonus: number;
    maximumBonus: number;
    costToken: string;
    upgradeCost: number;
    createdAt: Date;
    updatedAt: Date;
  };
  nft?: TNft;
  user?: TUserProfile;
};

export type TNftBadge = {
  badge?: {
    id: number;
    name: string;
    benefitAmount: number;
    benefitType: string;
    createdAt: Date;
    updatedAt: Date;
  };
  nft?: TNft;
  user?: TUserProfile;
  userBadge?: {
    status: string;
    id: number;
  };
};

export type TNftEquipmentReturns = {
  data: TNftEquipment;
};

export type TNftBadgeReturns = {
  data: TNftBadge;
};

export type TSimilarEquipmentReturns = {
  data: TEquipment[];
};

export type TSimilarBadgeReturns = {
  data: TBadge[];
};

export type TLevel = {
  id: number;
  level: number;
  rtCost: string;
  gtCost: string;
  maxRtEarningPerDay: string;
  maxGtEarningPerDay: string;
  levelingTime: number;
  functionUnlocked: string;
  createdAt: Date;
  updatedAt: Date;
  levelingTimeType: string;
};

export type TNftMaxLevel = {
  maxLevel: number;
  levels: Array<TLevel>;
};

export type TNftMaxLevelReturn = {
  data: TNftMaxLevel;
};

export type TNftMaxLevelQuery = {
  type: string;
};

export type TNftStatus =
  | "none"
  | "withdraw"
  | "claim"
  | "on_sale"
  | "level_up"
  | "be_used"
  | "disuse";

export type TNftUndepositQuery = {
  owner?: string;
  chainId?: number | string;
  tokenId?: string;
  nftType?: TCollectionType;
  page?: number;
  limit?: number;
  total?: number;
  totalPage?: number;
  searchEqual?: boolean;
};

export type TNftDeposit = {
  //Character
  rarity: keyof TRarity;
  minCount: number;
  totalCount: number;
  focus: number;
  memory: number;
  luck: number;
  endurance: number;
  gtEarning: number;
  rtEarning: number;
  averageEarning: number | string;
  tokenTypeEarning: EToken_Type;

  //common
  id: number;
  level: number;
  tokenId: number;
  imageUrl: string;
  thumbnailUrl: string;

  //Equipment
  itemType: number | string;
  bonus: number | string;

  //Badge
  benefitAmount: number | string;
  benefitType: TBenefitType;
  title: string;

  //isChecked
  isChecked?: boolean;
  nft: TNft;
};

export type TListDepositReturn = {
  total: number;
  page: number;
  totalPage: number;
  limit: number;
  data: TNftDeposit[];
};

export type TCharacterDetailQuery = {
  nftId: number | string;
  type: "market_place" | "collection";
};

export enum ETimeType {
  SECOND = "second",
  MINUTE = "minute",
}

export const TIME_TYPE = {
  MINUTES: "minutes",
  SECOND: "seconds",
};
