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
} from "./NotificationsService.type";

export const NotificationsService = {
  getNotificationsSystemList: (
    params: TNotificationSystemParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationSystemResponse>(
      "/notifications/system",
      {
        ...config,
        params,
      }
    );
  },
  getNotificationsSystemDetail: (
    { id }: TNotificationSystemDetailParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationSystemDetailResponse>(
      `/notifications/system/${id}`,
      {
        ...config,
      }
    );
  },
  getNotificationsUserList: (
    params: TNotificationUserParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationUserResponse>("/notifications/user", {
      ...config,
      params,
    });
  },
  getNotificationsUserDetail: (
    { id }: TNotificationUserDetailParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TNotificationUserDetailResponse>(
      `/notifications/user/${id}`,
      {
        ...config,
      }
    );
  },
};
