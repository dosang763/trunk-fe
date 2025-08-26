import { AxiosRequestConfig } from "axios";
import axiosInstance from "../AxiosSetup";
import { IReqSetting, IResSetting } from "./SettingService.type";
export const SettingService = {
  getSettings: (params: IReqSetting, config?: AxiosRequestConfig) => {
    return axiosInstance.get<IResSetting>(`/setting`, {
      ...config,
      params,
    });
  },
};
