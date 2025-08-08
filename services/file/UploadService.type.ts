import { IResponseData } from "../type";

export interface IUploadProfileImageRequest {
  file: File;
  description?: string;
}
export interface IUploadSupportAttachmentRequest {
  files: File[];
  description?: string;
}
export interface IUploadImage {
  success: boolean;
  uploadId: number;
  filePath: string;
  thumbnailPath: string;
  publicUrl: string;
}

export interface IUploadSupportAttachmentData {
  uploads: IUpload[];
}

export interface IUpload {
  success: boolean;
  uploadId: number;
  filePath: string;
  thumbnailPath: string;
  publicUrl: string;
  fileName?: string;
}

export type IUploadSupportAttachmentResponse =
  IResponseData<IUploadSupportAttachmentData>;
export type IUploadProfileImageResponse = IResponseData<IUploadImage>;
