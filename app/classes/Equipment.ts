import { TEquipment } from "./Marketplace";
import { TNft } from "./nft";

export type TUpgradeEquipmentReturn = {
  message: string;
  success: boolean;
  data: Partial<TEquipment>;
};

export type TUpgradeEquipmentArgs = {
  nftIds: Array<number>;
};

export type TUpgradeEquipmentFeeReturn = {
  message: string;
  success: boolean;
  data: {
    upgradeCost: number;
    costToken: string;
  };
};

export type TFeeUpgradeType = {
  upgradeCost: number;
  costToken: string;
};

export type TUpgradeFeeQuery = {
  itemType: string;
  level: number;
};

export type TEquipQuery = {
  characterNftId: number;
  equipmentNftId: number;
};

export type TUserEquipmentQuery = {
  limit?: number;
  page?: number;
  itemType: string;
  level?: number;
};

export type TUserEquipmentReturns = {
  data: Array<TEquipment>;
  total: number;
  page: number;
  totalPage: number;
  limit: number;
};

export type TEquipmentCollection = {
  bonus: number;
  createdAt: Date;
  deletedAt: null | Date;
  id: number;
  itemType: string;
  level: number;
  nft?: TNft;
  updatedAt: Date;
};

export type TEquipmentCollectionReturn = {
  data: TEquipmentCollection[];
  totalPage: number;
  total: number;
};
