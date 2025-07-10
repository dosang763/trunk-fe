import { AxiosRequestConfig } from "axios";
import axiosInstance from "../AxiosSetup";
import { TSubscriptionResponse } from "./SubscriptionService.type";

export const SubscriptionService = {
  getAllSubscription: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TSubscriptionResponse>(
      "/admin/subscription-plans",
      config
    );
  },
  getAllSubscriptionActive: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TSubscriptionResponse>(
      "/admin/subscription-plans/active",
      {
        ...config,
      }
    );
  },
};
