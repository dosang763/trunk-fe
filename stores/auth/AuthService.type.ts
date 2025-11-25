import { STATUS } from "@/constants/enum";
import { IData, IDataWithPage, IResponseData } from "@/services/type";
import { EUserLoginMethod } from "./authSlice";

export interface IReqLogin {
  email: string;
  password: string;
  ref?: string;
}

export interface IReqRegister {
  email: string;
  password: string;
  confirmPassword: string;
  ref?: string;
  language?: string;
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

export interface IProfile {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  email: string;
  status: STATUS;
  signUpIp: null;
  verificationIp: null;
  totalPurchases: number;
  platform: string;
  ref: null;
  gender: null;
  agreeUseInfomation: null;
  agreeUseInfomationAt: null;
  isAdultVerified: boolean;
  isMatureContent: boolean;
  sessions: Session[];
  subscriptions: ISubscriptionProfile[];
  language: string;
  loginWithSocial: null;
  myPlan: Subscription;
  initialRef: string;
  countAdultVerified: number;
  payments: Payment[];
  safeModeAvailable: boolean;
  currentSession: ICurrentSession;
  activeVip: boolean;
  signUpMethod: EUserLoginMethod;
}

export interface Payment {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  amount: string;
  currency: string;
  languageId: number;
  status: string;
  method: string;
  idempotencyKey: string;
  providerTransactionId: null;
  providerTransactionStatus: null;
  ip: string;
  platform: string;
}

export interface Session {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  uuid: string;
  ipAddress: string;
  userAgent: string;
  platform: string;
  browser: string;
  status: string;
  lastUpdateTimestamp: string;
  os: string;
}

export interface ICurrentSession {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  uuid: string;
  ipAddress: string;
  country: string;
  region: string;
  city: string;
  userAgent: string;
  platform: string;
  browser: string;
  refreshToken: string;
  refreshTokenExpiresAt: number;
  status: string;
  lastUpdateTimestamp: number;
  os: string;
  loginMethod: string;
}

export interface Subscription {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  currency: string;
  status: string;
  startedAt: string;
  expiresAt: string;
  autoRenew: boolean;
  isTrial: boolean;
  trialDays: number;
  subscriptionPlan: SubscriptionPlan;
}

export interface SubscriptionPlan {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  name: string;
  description: string;
  price: number;
  discountPrice: number;
  isPopular: boolean;
  durationDays: number;
  currency: string;
  status: string;
  discountRate: number;
  paypalPrice: number;
  duration: number;
  subheader: string;
  pricePerDuration: number;
}

export interface ISubscriptionProfile {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  currency: string;
  status: STATUS;
  startedAt: string;
  expiresAt: string;
  autoRenew: boolean;
  isTrial: boolean;
  trialDays: number;
  subscriptionPlan: ISubscriptionPlan;
}

export interface ISubscriptionPlan {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  description: string;
  price: string;
  discountPrice: null;
  isPopular: boolean;
  durationDays: number;
  currency: string;
  status: string;
}
export interface Session {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  uuid: string;
  ipAddress: string;
  userAgent: string;
  platform: string;
  browser: string;
  status: string;
  lastUpdateTimestamp: string;
  os: string;
}

export type TResUserInfo = IData<IUser>;
export type TResProfile = IData<IProfile>;

export interface IReqUserProfile {
  email: string;
}

export interface IReqUpdateProfile {
  gender: string;
  isMatureContent: boolean;
  agreeUseInfomation: boolean;
  oldPassword: string;
  newPassword: string;
  isAdultVerified: boolean;
}

export interface IDevice {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  uuid: string;
  ipAddress: string;
  userAgent: string;
  platform: string;
  browser: string;
  status: STATUS;
  lastUpdateTimestamp: string;
  os: string;
  user: IProfile;
  city: string;
  country: string;
  region: string;
  isCurrentDevice: boolean;
}

export type TResDevices = IResponseData<IDataWithPage<IDevice[]>>;

export interface IReqLogoutDevice {
  uuid: string;
}

export interface IReqLogout {
  refreshToken: string;
}

export interface IReqResetPasswordToken {
  token: string;
  password: string;
}

export interface ICheckTokenResetPassword {
  agreeUseInfomation: boolean;
  agreeUseInfomationAt: null;
  countAdultVerified: number;
  createdAt: string;
  deletedAt: null;
  email: string;
  gender: string;
  id: number;
  initialRef: string;
  isAdultVerified: boolean;
  isMatureContent: boolean;
  language: string;
  platform: string;
  ref: string;
  safeModeAvailable: boolean;
  signUpIp: string;
  status: string;
  totalPurchases: number;
  updatedAt: string;
  verifiedAt: null;
  verificationIp: null;
}
export type TResCheckTokenResetPassword = IData<ICheckTokenResetPassword>;

export interface IReqDeleteAccount {
  currentPassword: string;
  reason?: string;
  captchaToken?: string;
  confirmText?: string;
}

export interface IReqCheckPassword {
  password: string;
}

export interface IResCheckPassword {
  isValid: boolean;
  message: string;
}
export interface IReqTrackingAccessPage {
  language: string;
}
export type IResTrackingAccessPage = IResponseData<{
  success: true;
}>;

export interface IResDetectCountry {
  countryName: string;
  disableSafeMode: boolean;
}

export type TResDetectCountry = IResponseData<IResDetectCountry>;
