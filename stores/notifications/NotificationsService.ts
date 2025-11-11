import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";
import {
  TNotificationSystemDetailParams,
  TNotificationSystemDetailResponse,
  TNotificationSystemParams,
  TNotificationSystemResponse,
  TNotificationUserDetailParams,
  TNotificationUserDetailResponse,
  TNotificationUserParams,
  TNotificationUserResponse,
  TNotificationNewFlagResponse,
} from "./NotificationsService.type";

export const NotificationsService = {
  getNotificationsSystemList: (
    params: TNotificationSystemParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationSystemResponse>("/notifications", {
      ...config,
      params,
    });
  },
  getNotificationsSystemDetail: (
    { id }: TNotificationSystemDetailParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationSystemDetailResponse>(
      `/notifications/${id}`,
      {
        ...config,
      }
    );
  },
  getNotificationsUserList: (
    params: TNotificationUserParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationUserResponse>("/notifications", {
      ...config,
      params,
    });
  },
  getNotificationsUserDetail: (
    { id }: TNotificationUserDetailParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationUserDetailResponse>(
      `/notifications/${id}`,
      {
        ...config,
      }
    );
  },
  getNotificationsNewFlag: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TNotificationNewFlagResponse>(
      `/notifications/new-flag`,
      {
        ...config,
      }
    );
  },
};
