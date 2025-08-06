import { TFilePitch } from "@/components/common/upload-file/AppUploadFileSection";
import { IResponseData } from "../../services/type";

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
  res: unknown[];
}
export interface FormQuestionAnswer {
  customerServiceCategoryId: number;
  title: string;
  description: string;
  files: TFilePitch[];
}
export interface FormQuestionAnswerParams {
  customerServiceCategoryId: number;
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
export type TQuestionAnswerResponse = IResponseData<IQuestionAnswer[]>;
// export type TQuestionAnswerDetailResponse = IResponseData<{
//   status: string;
//   message: string;
//   data: IQuestionAnswer;
// }>;
