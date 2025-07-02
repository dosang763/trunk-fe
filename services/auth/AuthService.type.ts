import { IData } from "../type";

export interface IReqLogin {
  email: string;
  password: string;
}

export interface IReqRegister {
  email: string;
  password: string;
}

export interface IResLoginData {
  access_token: string;
  refresh_token: string;
}

export type IResLogin = IData<IResLoginData>;

export type IResRefreshToken = IData<{
  access_token: string;
  refresh_token: string;
}>;

export interface IResRegister {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  email: string;
  status: string;
  signUpIp: null;
  verificationIp: null;
  signInIp: null;
  lastSignInDate: null;
  restrictedDate: null;
  totalPurchases: number;
  platform: string;
  ref: null;
}

export type TUser = IResRegister;

export interface IReqResetPassword {
  email: string;
}

export interface IResResetPassword {
  message: string;
  token: string;
}

export interface IUser {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  email: string;
  password: string;
  status: string;
  forgotPasswordToken: null;
  forgotPasswordTokenExpiresAt: null;
  signUpIp: null;
  verificationIp: null;
  signInIp: string;
  lastSignInDate: string;
  restrictedDate: null;
  totalPurchases: number;
  platform: string;
  ref: null;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

export type TResProfile = IData<IUser>;

export interface IReqUserProfile {
  email: string;
}
