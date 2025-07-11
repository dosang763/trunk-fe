import { AxiosRequestConfig } from "axios";
import axiosInstance from "../AxiosSetup";
import {
  TRegisterSubscriptionParams,
  TSubscriptionResponse,
} from "./SubscriptionService.type";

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
    return axiosInstance.post<TSubscriptionResponse>(
      "/payment/create-payment-intent",
      data,
      config
    );
  },
};
