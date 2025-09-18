import { AxiosRequestConfig } from "axios";
import axiosInstance from "../../services/AxiosSetup";

export interface ILikeRequest {
  id: number;
}

export interface ILikeResponse {
  success: boolean;
  message?: string;
  data?: any;
}

export const LikeService = {
  likeContent: (id: number, config?: AxiosRequestConfig) => {
    return axiosInstance.post<boolean>(
      `/content/like/${id}`,

      {
        ...config,
      }
    );
  },
  unlikeContent: (id: number, config?: AxiosRequestConfig) => {
    return axiosInstance.post<boolean>(`/content/unlike/${id}`, {
      ...config,
    });
  },
};
