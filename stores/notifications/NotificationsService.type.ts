import { IResponseData, TRequestPage } from "../../services/type";

export interface INotificationSystemData {
  status: string;
  message: string;
  data: INotificationSystem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
export interface INotificationSystem {
  id: number;
  name: string;
  title: string;
  status: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
}
export interface INotificationUserData {
  status: string;
  message: string;
  data: INotificationUser[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
export interface INotificationUser {
  id: number;
  name: string;
  title: string;
  status: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
}

export type TNotificationSystemParams = TRequestPage;
export type TNotificationSystemDetailParams = {
  id: number;
};
export type TNotificationSystemResponse =
  IResponseData<INotificationSystemData>;
export type TNotificationSystemDetailResponse = IResponseData<{
  status: string;
  message: string;
  data: INotificationSystem;
}>;

export type TNotificationUserParams = TRequestPage;
export type TNotificationUserDetailParams = {
  id: number;
};
export type TNotificationUserResponse = IResponseData<INotificationUserData>;
export type TNotificationUserDetailResponse = IResponseData<{
  status: string;
  message: string;
  data: INotificationSystem;
}>;

// New-flag response type based on provided JSON structure
export interface INotificationNewFlagData {
  status: string;
  message: string;
  data: {
    isNewNotification: boolean;
  };
}
export type TNotificationNewFlagResponse = IResponseData<INotificationNewFlagData>;
