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

export type IResSetting = IResponseData<ISettingData[]>;
export type IReqSetting = {
  group: SettingGroup;
  status?: STATUS;
};
