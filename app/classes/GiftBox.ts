import { TNftStatus } from "./nft";
import { EToken_Type, TUserProfile } from "./User";

export type TGiftBox = {
  openingCost: number;
  openingTime: number;
  costToken: EToken_Type;
  finishUnlockAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  status: TGiftBoxStatus;
  id: number;
  openingTimeType: string;
};

export type TGiftBoxStatus = "lock" | "unlock" | "unlocked";

export type TGiftBoxListReturn = {
  data: TGiftBox[];
  totalPage: number;
};

export type TEquipmentReceive = {
  bonus: number;
  createdAt: string;
  deletedAt: null | Date;
  id: number;
  itemType: "0" | "1" | "2" | "3";
  level: number;
  updatedAt: string;
  nft: {
    availableOffer: boolean;
    chainId: number | null;
    createdAt: string;
    deletedAt: null | Date;
    id: number;
    imageUrl: string;
    price: string;
    status: TNftStatus;
    token: EToken_Type;
    tokenId: null | number;
    type: string;
    updatedAt: string;
  };
  userId: number;
  user: TUserProfile;
};
