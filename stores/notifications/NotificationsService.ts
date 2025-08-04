import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";
import {
  TNotificationSystemDetailParams,
  TNotificationSystemDetailResponse,
  TNotificationSystemParams,
  TNotificationSystemResponse,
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
  //   registerSubscription: (
  //     data: TRegisterSubscriptionParams,
  //     config?: AxiosRequestConfig
  //   ) => {
  //     return axiosInstance.post<TSubscriptionResponse>(
  //       "/payment/create-payment-intent",
  //       data,
  //       config
  //     );
  //   },
  //   getPaymentHistory: (params: TRequestPage, config?: AxiosRequestConfig) => {
  //     return axiosInstance.get<THistorySubscriptionResponse>(
  //       "/user/payment-history",
  //       {
  //         ...config,
  //         params,
  //       }
  //     );
  //   },
};
