import axiosInstance from "@/services/AxiosSetup";
import { IResponseData, TRequestPage } from "@/services/type";
import {
  IReqCheckPassword,
  IReqDeleteAccount,
  IReqLogin,
  IReqLogout,
  IReqLogoutDevice,
  IReqRegister,
  IReqResetPassword,
  IReqResetPasswordToken,
  IReqTrackingAccessPage,
  IReqUpdateProfile,
  IReqUserProfile,
  IResCheckPassword,
  IResLogin,
  IResRefreshToken,
  IResRegister,
  IResResetPassword,
  IResTrackingAccessPage,
  TResCheckTokenResetPassword,
  TResDetectCountry,
  TResDevices,
  TResProfile,
  TResUserInfo,
} from "@/stores/auth/AuthService.type";
import { AxiosRequestConfig } from "axios";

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
      "/auth/forgot-password",
      data,
      config
    );
  },
  checkTokenResetPassword(token: string, config?: AxiosRequestConfig) {
    return axiosInstance.get<TResCheckTokenResetPassword>(
      "/auth/check-forgot-password-token",
      {
        ...config,
        params: { token },
      }
    );
  },
  resetPassword: (
    body: Partial<IReqResetPasswordToken>,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.put<IResponseData<IResResetPassword>>(
      "/auth/reset-password",
      body,
      {
        ...config,
      }
    );
  },
  refreshToken(refreshToken: string, config?: AxiosRequestConfig) {
    return axiosInstance.post<IResRefreshToken>(
      "/auth/refresh-token",
      {
        refreshToken: refreshToken,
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
  logout: (data: IReqLogout, config?: AxiosRequestConfig) => {
    return axiosInstance.post("/auth/logout", data, config);
  },

  deleteAccount: (body: IReqDeleteAccount, config?: AxiosRequestConfig) => {
    return axiosInstance.delete("/user/account", {
      data: body,
      ...config,
    });
  },

  checkPassword: (data: IReqCheckPassword, config?: AxiosRequestConfig) => {
    return axiosInstance.post<IResponseData<IResCheckPassword>>(
      "/user/check-password",
      data,
      config
    );
  },
  trackingAccessPage: (
    data: IReqTrackingAccessPage,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.post<IResponseData<IResTrackingAccessPage>>(
      "/user/access-page",
      data,
      config
    );
  },
  detectCountry: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResDetectCountry>("/setting/detect-country", {
      ...config,
    });
  },
};
