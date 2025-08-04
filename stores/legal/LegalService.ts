import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";
import {
  TLegalDetailByNameParams,
  TLegalDetailByNameResponse,
  TLegalParams,
  TLegalResponse,
} from "./LegalService.type";

export const LegalService = {
  getLegalList: (params: TLegalParams, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TLegalResponse>("/legal-documents", {
      ...config,
      params,
    });
  },
  getLegalDetailByName: (
    params: TLegalDetailByNameParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TLegalDetailByNameResponse>(
      `/legal-documents/${params.identifier}`,
      {
        ...config,
        params,
      }
    );
  },
};
