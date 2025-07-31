import axiosInstance from "../AxiosSetup";
import { AxiosRequestConfig } from "axios";
import {
  IUploadProfileImageRequest,
  IUploadProfileImageResponse,
  IUploadSupportAttachmentResponse,
} from "./UploadService.type";

// uploadFile using signed url
export const UploadFileService = {
  updateFileSupportAttachment: (
    data: FormData,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.post<IUploadSupportAttachmentResponse>(
      "/upload/support-attachment",
      data,
      {
        ...config,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  },
  updateProfileImage: (
    params: IUploadProfileImageRequest,
    config?: AxiosRequestConfig
  ) => {
    const formData = new FormData();
    formData.append("image", params.file);
    formData.append("description", params.description || "");
    return axiosInstance.post<IUploadProfileImageResponse>(
      "/upload/profile-image",
      formData,
      {
        ...config,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  },
  // genSignatureUploadImage: (
  //   params: IReqGenSignatureUpload,
  //   config?: AxiosRequestConfig
  // ) => {
  //   return axiosInstance.post<IResGenSignatureUpload>(
  //     "/file/generate-upload-signature",
  //     params,
  //     config
  //   );
  // },
};
