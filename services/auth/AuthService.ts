import { AxiosRequestConfig } from "axios";
import {
  IReqLogin,
  IReqRegister,
  IReqResetPassword,
  IReqUserProfile,
  IResLogin,
  IResRefreshToken,
  IResRegister,
  IResResetPassword,
  TResProfile,
} from "./AuthService.type";
import axiosInstance from "../AxiosSetup";

export const AuthService = {
  login: (data: IReqLogin, config?: AxiosRequestConfig) => {
    return axiosInstance.post<IResLogin>("/auth/login", data, config);
  },
  register: (data: IReqRegister, config?: AxiosRequestConfig) => {
    return axiosInstance.post<IResRegister>("/auth/register", data, config);
  },
  resendForgotPassword: (
    data: IReqResetPassword,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.post<IResResetPassword>(
      "/auth/resend-forgot-password",
      data,
      config
    );
  },
  refreshToken(refreshToken: string, config?: AxiosRequestConfig) {
    return axiosInstance.post<IResRefreshToken>(
      "/auth/refresh-token",
      {
        refresh_token: refreshToken,
      },
      config
    );
  },
  getProfile: (params: IReqUserProfile, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResProfile>("/user", {
      params,
      ...config,
    });
  },
  logout() {
    return axiosInstance.post("/logout");
  },
};
