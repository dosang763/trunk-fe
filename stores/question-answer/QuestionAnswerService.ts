import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";
import {
  FormQuestionAnswerParams,
  TQuestionAnswerMarkReadParams,
  TQuestionAnswerParams,
  TQuestionAnswerResponse,
} from "./QuestionAnswerService.type";

export const QuestionAnswerService = {
  getQuestionAnswerList: (
    params: TQuestionAnswerParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TQuestionAnswerResponse>("/qa", {
      ...config,
      params,
    });
  },
  createQA: (body: FormQuestionAnswerParams, config?: AxiosRequestConfig) => {
    return axiosInstance.post<boolean>("/qa", body, config);
  },
  markReadQA: (
    params: TQuestionAnswerMarkReadParams,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<boolean>(`/qa/check-answer/${params.id}`, config);
  },
};
