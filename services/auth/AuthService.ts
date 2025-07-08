import { AxiosRequestConfig } from "axios";
import {
  IReqLogin,
  IReqLogoutDevice,
  IReqRegister,
  IReqResetPassword,
  IReqUpdateProfile,
  IReqUserProfile,
  IResLogin,
  IResRefreshToken,
  IResRegister,
  IResResetPassword,
  TResDevices,
  TResProfile,
  TResUserInfo,
} from "./AuthService.type";
import axiosInstance from "../AxiosSetup";
import { TRequestPage } from "../type";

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
  getUserInfo: (params: IReqUserProfile, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResUserInfo>("/user", {
      params,
      ...config,
    });
  },
  getProfile: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResProfile>("/user/profile", {
      ...config,
    });
  },
  getDevices: (params: TRequestPage, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResDevices>("/user/devices", {
      params,
      ...config,
    });
  },
  updateProfile: (
    body: Partial<IReqUpdateProfile>,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.put<unknown>("/user/profile", body, {
      ...config,
    });
  },
  logoutDevice: (
    body: Partial<IReqLogoutDevice>,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.post<unknown>("/auth/logout-by-uuid", body, {
      ...config,
    });
  },
  logout() {
    return axiosInstance.post("/logout");
  },
};
