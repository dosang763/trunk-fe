import { TFilePitch } from "@/components/common/upload-file/AppUploadFileSection";
import { IResponseData } from "../../services/type";
import { QAA_STATUS } from "@/constants/enum";

export interface IQuestionAnswerData {
  data: IQuestionAnswer[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  ticketsWithUnreadResponses: number;
}

export interface IQuestionAnswer {
  id: number;
  userId: number;
  title: string;
  description: string;
  files: string[];
  isRead: boolean;
  responseCheckTime: null;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  status: QAA_STATUS;
  res: IRes[];

  hasUnreadResponse: boolean;
  responseCount: number;
  unreadResponseCount: number;
  createdAtTimestamp: string;
}

export interface Admin {
  id: number;
  username: string;
}

export interface IRes {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  ticketId: number;
  adminId: number;
  response: string;
  attachments: any[] | null;
  status: string;
  isRead: boolean;
  responseCompletedTime: string;
  isInternal: boolean;
  admin: Admin;
}

export interface IAdmin {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  email: string;
  username: string;
  role: string;
  status: string;
  forgotPasswordToken: string;
  forgotPasswordTokenExpiresAt: string;
}

export interface FormQuestionAnswer {
  // customerServiceCategoryId: number;
  title: string;
  description: string;
  files: TFilePitch[];
}
export interface FormQuestionAnswerParams {
  // customerServiceCategoryId: number;
  title: string;
  description: string;
  files: string[];
}

export type TQuestionAnswerParams = {
  isRead?: "true" | "false";
};
export type TQuestionAnswerDetailParams = {
  id: number;
};
export type TQuestionAnswerMarkReadParams = {
  id: number;
};
export type TQuestionAnswerResponse = IResponseData<IQuestionAnswerData>;
// export type TQuestionAnswerDetailResponse = IResponseData<{
//   status: string;
//   message: string;
//   data: IQuestionAnswer;
// }>;
