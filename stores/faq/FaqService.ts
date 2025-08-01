import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";
import {
  TCategoryResponse,
  TFaqDetailParams,
  TFaqDetailResponse,
  TFaqParams,
  TFaqResponse,
} from "./FaqService.type";

export const FaqService = {
  getSupportCategoryList: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TCategoryResponse>("/qa/categories", {
      ...config,
    });
  },
  getFaqList: (params: TFaqParams, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TFaqResponse>("/faq", {
      ...config,
      params,
    });
  },
  getFaqDetail: (params: TFaqDetailParams, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TFaqDetailResponse>(`/faq/${params.id}`, config);
  },
};
