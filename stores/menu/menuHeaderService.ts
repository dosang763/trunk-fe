import axios, { AxiosRequestConfig } from "axios";
import { IMenuHeaderItem, IResMenuHeader } from "./menuHeaderService.type";
import axiosInstance from "@/services/AxiosSetup";

export const MenuHeaderService = {
  getMenu: (
    params: { group: string; status: string },
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<IResMenuHeader>("/setting", {
      ...config,
      params,
    });
  },
};
