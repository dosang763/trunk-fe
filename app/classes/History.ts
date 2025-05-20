import { TUserSocial } from "./Social";
import { TUserProfile } from "./User";

export type TOfferRecord = {
  id: number;
  user: TUserProfile;
  token: "1" | "0";
  from: string;
  price: string;
  fee: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null | Date;
};

export type TOfferListReturn = {
  data: [TOfferRecord[], number];
};

export type TTradingRecord = {
  createdAt: Date;
  event: keyof typeof TRADING_EVENT;
  from: string;
  fromUser: TUserSocial;
  id: string;
  priceSGT: string;
  to: null | unknown;
  toUser: TUserSocial;
  updatedAt: Date;
};

export type TTradingListReturn = {
  data: TTradingRecord[];
};

export const TRADING_EVENT = {
  listing: "Listing",
  cancel_listing: "Cancel Listing",
  sold: "Sold",
  make_offer: "Make Offer",
  cancel_offer: "Cancel Offer",
  accept_offer: "Accept Offer",
};
