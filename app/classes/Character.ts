import { TEquipment } from "./Marketplace";
import { TRarity } from "./Mint";
import { TNft } from "./nft";
import { TBenefitType } from "./User";

export type TCharacterCollection = {
  amount: string | number;
  activated: boolean;
  id: number;
  name: null | string;
  rarity: keyof TRarity;
  mintCount: number;
  totalCount: number;
  totalEarning: number;
  focus: number;
  memory: number;
  luck: number;
  endurance: number;
  level: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null | Date;
  benefitAmount?: number;
  benefitType?: TBenefitType;
  nft?: TNft;
  equipments?: TEquipment[];
  unlock_glass_slot: boolean;
  unlock_hat_slot: boolean;
  unlock_medicine_slot: boolean;
  unlock_ring_slot: boolean;
};

export type TActiveCharacterDetail = {
  giftBoxDropChance: number;
  averageEarning: number;
  createdAt: Date;
  deletedAt: Date | null;
  endurance: number;
  finishLevelUpAt: string;
  focus: number;
  id: number;
  level: number;
  luck: number;
  memory: number;
  mintCount: number;
  name: null | string;
  nft?: TNft;
  rarity: string;
  readingTimeRequired: number;
  staminaDecayRate: number;
  totalCount: number;
  totalGTEarning: string;
  totalRTEarning: string;
  tokenTypeEarning: string;
  updatedAt: Date;
  mintable: boolean;
  equipments?: TEquipment[];
  unlock_glass_slot: boolean;
  unlock_hat_slot: boolean;
  unlock_medicine_slot: boolean;
  unlock_ring_slot: boolean;
};

export type TCharacterCollectionReturn = {
  page: number;
  limit: number;
  data: TCharacterCollection[];
  totalPage: number;
  total: number;
};

export type TActiveCharacterDetailReturn = {
  data: TActiveCharacterDetail;
  message: string;
  success: boolean;
};
export type TAvailableUpgradePointReturns = {
  data: {
    availablePoint: number;
  };
};

export type TLevelUpQuery = {
  id: number;
  body: {
    focus: number;
    memory: number;
    luck: number;
    endurance: number;
  };
};

export type TSlotStatus = {
  unlock_hat_slot: boolean;
  unlock_glass_slot: boolean;
  unlock_medicine_slot: boolean;
  unlock_ring_slot: boolean;
};

export type TCharacterSlotStatusReturns = {
  data: TSlotStatus;
};

export type TActivateCharacterReturn = {
  data: {
    message: string;
    success: boolean;
  };
};

export type TEquipmentSlot = {
  category: string;
  itemType: string;
  slotKey: keyof TSlotStatus;
  backgroundColor: string;
  textColor: string;
};
