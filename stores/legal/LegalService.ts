import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";
import { TLegalParams, TLegalResponse } from "./LegalService.type";

export const LegalService = {
  getLegalList: (params: TLegalParams, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TLegalResponse>("/legal-documents", {
      ...config,
      params,
    });
  },
};
