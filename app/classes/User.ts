import { TGiftBox } from "./GiftBox";
import { TSocialProfile } from "./Social";
import { TNftStatus } from "./nft";

export enum EToken_Type {
  RT = "0",
  GT = "1",
}

export enum ELastConfirmLimitDateType {
  EPISODE = "episode",
  EARNING = "earning",
}

export type TQueryUserOption = {
  limit?: number;
  page?: number;
  email?: string;
};

export type TUserInformation = {
  badgesOwned: number | string;
  charactersOwned: number | string;
  emailAddress: string;
  equipmentOwned: number | string;
  r2eEpisodesLimit: number | string;
  totalEarning: {
    SRT: string;
    SGT: string;
  };
  totalEpisodesRead: number | string;
  totalReadTime: number | string;
  totalSpending: {
    SRT: string;
    SGT: string;
  };
  avgTimePerEpisode: string;
  avgReadTimePerDay: string;
  totalTime?: number;
};

export type TUserProfileReturn = {
  data: TUserProfile;
};

export type TUserActivities = {
  action: string;
  asset: string;
  rewardEarned: string;
  GTEarning: string;
  RTEarning: string;
  GTSpending: string;
  RTSpending: string;
  date: Date;
  describe: null | {
    comics: string;
    episode: number;
    episodeCode?: string;
    episodeString?: string;
    toonCode?: string;
    id: number;
    readingTime: number;
    webtoonEpisodesId?: number;
  };
  id: number;
  note?: string;
  tokenType: "EP" | "FLKZ";
  subType: ACTIVITY_SUBTYPE;
  seller: any;
};

export type TListActivitiesReturn = {
  data: TUserActivities[];
  message: string;
  success: boolean;
  total: number;
  totalPage: number;
  limit: number;
};

export type TUserActivitiesArgs = {
  startDate: string;
  endDate: string;
  limit: number;
  page: number;
  type: string;
  nftId?: string;
};

export type TCollectionType = "badge" | "characters" | "equipment" | "gift-box";

export type TStatusInUseType = "None" | "InUse" | "NotInUse";
export type TBadgeCollectionType = "all" | "claimed" | "unclaimed";

export type TCollectionQuery = {
  limit?: number;
  page?: number;
  type?: TCollectionType;
  keyword?: string;
  totalPage?: number;
  chainId?: number;
  status?: string[];
  mintable?: boolean;
  statusInUse?: TStatusInUseType;
  badgeType?: TBadgeCollectionType;
};

export type TCollectionCharacters = {
  amount: string;
  availableOffer: boolean;
  chainId: number;
  nft?: {
    badges: TBadgesConfig;
    id: number;
    status: string;
    imageUrl: string;
    thumbnailUrl: string;
  };
  character?: {
    endurance: number;
    focus: number;
    level: number;
    luck: number;
    memory: number;
    mintCount: number;
    name: string | null;
    rarity: string;
    totalCount: number;
    totalEarning: number;
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: null | Date;
    averageEarning: number;
    tokenTypeEarning: EToken_Type;
  };
  equipment?: {
    id: number;
    itemType: string;
    level: number;
    bonus: number;
    createdAt: Date;
    updatedAt: Date;
    character?: any;
  };
  badgesConfig?: TBadgesConfig;
  userId: number;
  id: number;
  imageUrl: string;
  status: TNftStatus;
  price: string;
  token: string;
  tokenId: number;
  type: TCollectionType;
  giftBox?: TGiftBox;
  thumbnailUrl: string;
};

export type TCollectionItemsReturn = {
  data: TCollectionCharacters[];
  page: number;
  message: "Success" | "Error";
  success: boolean;
  total: number;
  totalPage: number;
};

export enum EUserSyncStatus {
  NONE = "none",
  PENDING = "pending",
  SUCCESS = "success",
}

export type TUserToomics = {
  id: number;
  userId: number;
  userToomicsId: number;
  relationUuid: string;
  email?: string;
  socialId?: string;
  socialName?: string;
  directionFrom?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type TUserWebtoonAuthor = {
  id: number;
  name: string;
  userId: number;
  address: string;
  memo: string;
  pendingGT: string;
  pendingRT: string;
  earningsGT: string;
  earningsRT: string;
  earnedGT: string;
  earnedRT: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  totalWithdrawCompleted: number;
};

export type TUserProfile = {
  GTAvailable: string;
  GTBalance: string;
  GTEarned: string;
  GTSpending: string;
  RTAvailable: string;
  RTBalance: string;
  RTEarned: string;
  RTSpending: string;
  createdAt: Date;
  deletedAt: Date | null;
  email: string;
  id: number;
  totalEpisodesRead: number;
  totalReadTime: number;
  updatedAt: string;
  verifiedAt: string;
  verifyStatus: string;
  totalTime: number;
  badgesOwned: string | number;
  charactersOwned: string | number;
  quipmentOwned: string | number;
  r2eEpisodesLimit: number;
  avgTimePerEpisode?: string;
  avgReadTimePerDay?: string;
  averageReadTimePerDay?: number;
  episodesLeft?: number;
  isUserHaveWallet?: boolean;
  isShowTokenDeductionPopup: boolean;
  lastConfirmEpisodeLimitDate?: Date;
  lastConfirmEarningLimitDate?: Date;
  openRegistration: number;
  registrationRewardCharecter: number;
  isNotEmailWhenRegisterSocial: boolean;
  social: TSocialProfile;
  syncStatus: EUserSyncStatus;
  method: string;
  userToomics?: TUserToomics;
  isCoachMaks: boolean;
  hp: string;
  stamina: string;
  webtoonAuthor?: TUserWebtoonAuthor;
};

export type TUserEarningProfile = {
  email: string;
  userReadEpisodes: number;
  totalEpisodes: number;
  hp: string;
  refillHpAt: string;
  badgeUsing: null | {
    badgesConfig: TBadgesConfig;
    nft: {
      badges: TBadgesConfig;
      id: number;
      status: string;
      imageUrl: string;
    };
    id: number;
  };
  earningToday: {
    RTEarning: number;
    GTEarning: number;
    episode: number;
  };
  earningTotal: {
    RTEarning: number;
    GTEarning: number;
    episode: number;
  };
};
export type TUserEarningProfileReturn = {
  data: TUserEarningProfile;
  message: string;
  success: boolean;
};

export type TUserEarningProcess = {
  maxEarningPerDay: string;
  tokenType: string;
  totalEarning: string;
};

export type TUserEarningProcessReturn = {
  message: string;
  success: boolean;
  data: TUserEarningProcess;
};
export type TUserStamina = {
  data: {
    stamina: string;
  };
};
export type TUserStaminaRefillCost = {
  data: {
    totalRefillCost: number;
  };
};

export type TUserHP = {
  data: {
    hp: string;
  };
};
export type TUserHPRefillCost = {
  data: {
    refillHpCost: string;
    totalRefillCost: number;
    tokenRefillHp: string;
  };
};

export type TCollectionSuggestQuery = {
  type: "badge" | "characters" | "equipment";
  keyword: string;
  status?: TNftStatus;
};

export type TCollectionSuggestReturn = {
  data: number[];
};

export type TBadgesConfig = {
  id: number;
  name: string;
  imageUrl: string;
  requirementAmount: number;
  requirementType: string;
  benefitAmount: number;
  benefitType: TBenefitType;
  claimCost: string;
  costToken: string;
  badgeID?: number;
  thumbnailUrl: string;
};

export type TBenefitType = "daily_earning" | "r2e_episode";

export type THistoryArgs = {
  limit?: number;
  page?: number;
  from?: string;
  to?: string;
  total?: number;
};

export type THistoryRecordData = {
  amount: string;
  deleted_at: null | Date;
  nfts: null | string;
  status: WITHDRAW_STATUS;
  token_type: null | "0" | "1";
  tx: string | null;
  type: TX_HISTORY_TYPE;
  updated_at: Date;
  user_id: number;
  chain_id: number;
  token_address: string;
  collection_address: string;
  token_id: string;
  requester: string | null;
};

export type THistoryReturn = {
  data: THistoryRecordData[];
  total: number;
  totalPage: number;
};

export enum WITHDRAW_STATUS {
  CANCEL = "4",
  DONE = "3",
  REJECTED = "2",
  APPROVED = "1",
  PENDING = "0",
}

export enum TX_HISTORY_TYPE {
  DEPOSIT_NFT = "deposit_nft",
  DEPOSIT_TOKEN = "deposit_token",
  WITHDRAW_TOKEN = "withdraw_token",
  WITHDRAW_NFT = "withdraw_nft",
}

export enum ACTIVITY_SUBTYPE {
  BUY_CHARACTER = "BUY_CHARACTER",
  SELL_CHARACTER = "SELL_CHARACTER",
  BUY_EQUIPMENT = "BUY_EQUIPMENT",
  SELL_EQUIPMENT = "SELL_EQUIPMENT",
  BUY_BADGE = "BUY_BADGE",
  CLAIM_BADGE = "CLAIM_BADGE",
  SELL_BADGE = "SELL_BADGE",
  UPGRADE_EQUIPMENT = "UPGRADE_EQUIPMENT",
  OPEN_GIFT_BOX = "OPEN_GIFT_BOX",
  MINT_NEW_CHARACTER = "MINT_NEW_CHARACTER",
  READ_TO_EARN = "READ_TO_EARN",
  READ_TO_EARN_WITH_EVENT = "READ_TO_EARN_WITH_EVENT",
  LEVEL_UP = "LEVEL_UP",
  REFILL_STAMINA = "REFILL_STAMINA",
  AUTO_REFILL_STAMINA = "AUTO_REFILL_STAMINA",
  REFILL_HP = "REFILL_HP",
  WITHDRAW_TOKEN = "WITHDRAW_TOKEN",
  ADMIN_REQUEST_PAYMENT_SGT = "ADMIN_REQUEST_PAYMENT_SGT",
  ADMIN_REQUEST_DEDUCT_SGT = "ADMIN_REQUEST_DEDUCT_SGT",
  ADMIN_REQUEST_PAYMENT_SRT = "ADMIN_REQUEST_PAYMENT_SRT",
  ADMIN_REQUEST_DEDUCT_SRT = "ADMIN_REQUEST_DEDUCT_SRT",
  ADMIN_REQUEST_PAYMENT_HP = "ADMIN_REQUEST_PAYMENT_HP",
  ADMIN_REQUEST_DEDUCT_HP = "ADMIN_REQUEST_DEDUCT_HP",
  ADMIN_REQUEST_PAYMENT_STAMINA = "ADMIN_REQUEST_PAYMENT_STAMINA",
  ADMIN_REQUEST_DEDUCT_STAMINA = "ADMIN_REQUEST_DEDUCT_STAMINA",
  ADMIN_REQUEST_PAYMENT_CHARACTER = "ADMIN_REQUEST_PAYMENT_CHARACTER",
  ADMIN_REQUEST_DEDUCT_CHARACTER = "ADMIN_REQUEST_DEDUCT_CHARACTER",
  ADMIN_REQUEST_PAYMENT_EQUIPMENT = "ADMIN_REQUEST_PAYMENT_EQUIPMENT",
  ADMIN_REQUEST_DEDUCT_EQUIPMENT = "ADMIN_REQUEST_DEDUCT_EQUIPMENT",
  ADMIN_REQUEST_PAYMENT_BADGE = "ADMIN_REQUEST_PAYMENT_BADGE",
  ADMIN_REQUEST_DEDUCT_BADGE = "ADMIN_REQUEST_DEDUCT_BADGE",
  REWARD_PAYMENT_BY_MISSION_FIRST_EARNING = "REWARD_PAYMENT_BY_MISSION_FIRST_EARNING",
  REWARD_PAYMENT_BY_MISSION_SIGNUP_FOR_TOOTHREE = "REWARD_PAYMENT_BY_MISSION_SIGNUP_FOR_TOOTHREE",
  REWARD_PAYMENT_BY_MISSION_SIGNUP_FOR_TOOMICS = "REWARD_PAYMENT_BY_MISSION_SIGNUP_FOR_TOOMICS",
  WEBTOON_BUY_EPISODE = "WEBTOON_BUY_EPISODE",
}
export type TMintCollectionCharacters = {
  amount?: string;
  availableOffer?: boolean;
  chainId?: number;
  nft?: {
    id: number;
    status: string;
  };
  character?: {
    endurance: number;
    focus: number;
    level: number;
    luck: number;
    memory: number;
    mintCount: number;
    name: string | null;
    rarity: string;
    totalCount: number;
    totalEarning: number;
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: null | Date;
    averageEarning: number;
    tokenTypeEarning: EToken_Type;
  };
  equipment?: {
    id: number;
    itemType: string;
    level: number;
    bonus: number;
    createdAt: Date;
    updatedAt: Date;
  };
  badgesConfig?: TBadgesConfig;
  userId?: number;
  id?: number;
  imageUrl?: string;
  status?: TNftStatus;
  price?: string;
  token?: string;
  tokenId?: number;
  type?: TCollectionType;
  giftBox?: TGiftBox;
};

export type TUserPermissionReturn = {
  message: string;
  success: boolean;
  data: {
    minting: boolean;
    levelUpCharacter: boolean;
    listCharacter: boolean;
    purchaseCharacter: boolean;
    makeCharacterOffer: boolean;
    upgradeEquipment: boolean;
    listEquipment: boolean;
    purchaseEquipment: boolean;
    makeEquipmentOffer: boolean;
    readToEarn: boolean;
  };
};

export type TSendWalletInfoReturn = {
  message: string;
  data: string;
  success: boolean;
};

export type TConnectWalletHistory = {
  wallet_type: string;
  address: string | null | undefined;
};

export type TChangePasswordBody = {
  currentPassword: string;
  newPassword: string;
};

export const PASSWORD_ERROR = {
  PASSWORD_WRONG: "user/password",
  SAME_PASSWORD: "user/change-password-same-old-password",
};

export type TDeleteAccountBody = {
  comment: string;
};

export type TUpdateLastConfirmLimitDateBody = {
  type: ELastConfirmLimitDateType;
};
