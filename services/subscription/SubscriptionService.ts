import { AxiosRequestConfig } from "axios";
import axiosInstance from "../AxiosSetup";
import {
  THistorySubscriptionResponse,
  TRegisterSubscriptionParams,
  TRegisterSubscriptionResponse,
  TSubscriptionResponse,
} from "./SubscriptionService.type";
import { TRequestPage } from "../type";

export const SubscriptionService = {
  getAllSubscriptionByCurrency: (
    currency: string,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TSubscriptionResponse>("/payment/payment-plans", {
      ...config,
      params: { currency },
    });
  },
  registerSubscription: (
    data: TRegisterSubscriptionParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.post<TRegisterSubscriptionResponse>(
      "/payment/create-payment-intent",
      data,
      config
    );
  },
  getPaymentHistory: (params: TRequestPage, config?: AxiosRequestConfig) => {
    return axiosInstance.get<THistorySubscriptionResponse>(
      "/user/payment-history",
      {
        ...config,
        params,
      }
    );
  },
};
