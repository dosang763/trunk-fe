import { SettingGroup, STATUS } from "@/constants/enum";
import { IResponseData } from "../type";

export interface ISettingData {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
  metadata: MetaSetting[];
  locale: string;
}

export interface MetaSetting {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  key: string;
  value: string;
}

export type TLanguageSupportData = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  code: string;
  name: string;
  locale: string;
  currency: string;
  currencySymbol: string;
  currencyName: string;
  isSubscription: boolean;
  isCoins: boolean;
  isDefault: boolean;
  status: "active" | "inactive" | string;
  order: number;
};

export type IResSetting = IResponseData<ISettingData[]>;
export type TLanguageSupportReturn = IResponseData<TLanguageSupportData[]>;
export type IReqSetting = {
  group: SettingGroup;
  status?: STATUS;
};
