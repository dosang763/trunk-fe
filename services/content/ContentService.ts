import { AxiosRequestConfig } from "axios";
import axiosInstance from "../AxiosSetup";
import {
  IReqComicPopular,
  IReqComicForYou,
  IReqComicRecent,
  IReqContentClassification,
  IReqContentList,
  IReqDailyCalendar,
  IReqDeleteRecentlyReads,
  IReqRecentlyWatched,
  IReqSaveRecentlyWatched,
  TReqContentBanner,
  TResContentBanner,
  TResContentClassification,
  TResContentDailyCalendar,
  TResContentList,
  TResComicPopular,
  TResComicForYou,
  TResComicRecent,
  TResRecentlyWatched,
} from "./ContentService.type";
import { TResContentGenreList } from "./types/GenreList.type";
import {
  IReqContentDetail,
  TResContentDetail,
} from "./types/ContentDetail.type";
import { IReqEpisodeDetail, TResEpisodeDetail } from "./types/Episode.type";
import { TResGenreList } from "./types/Genre.type";

export const ContentService = {
  getContentBanner: (
    params: TReqContentBanner,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResContentBanner>("/content/display-content", {
      ...config,
      params,
    });
  },
  getDailyCalendar: (
    params: IReqDailyCalendar,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResContentDailyCalendar>(
      "/content/daily-calendar",
      { ...config, params }
    );
  },
  getRecentlyRead: (params: IReqDailyCalendar, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResContentDailyCalendar>(
      "/content/recently-watched",
      { ...config, params }
    );
  },
  getContentClassification: (
    params: IReqContentClassification,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResContentClassification>(
      "/content/content-classification",
      { ...config, params }
    );
  },
  getComicPopular: (params: IReqComicPopular, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResComicPopular>("/content/popular", {
      ...config,
      params,
    });
  },
  getComicForYou: (params: IReqComicForYou, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResComicForYou>("/content/for-you", {
      ...config,
      params,
    });
  },
  getComicRecent: (params: IReqComicRecent, config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResComicRecent>("/content/recent", {
      ...config,
      params,
    });
  },

  getContentGenreList: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResContentGenreList>(
      "/content/grouped-by-genre",
      {
        params: {
          type: "display",
          // limit: 10,
        },
        ...config,
      }
    );
  },
  getContentGenreListPopular: (config?: AxiosRequestConfig) => {
    return axiosInstance.get<TResGenreList>("/content/genres", {
      params: {
        type: "content",
      },
      ...config,
    });
  },
  getEpisodeDetail: (
    params: IReqEpisodeDetail,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResEpisodeDetail>(
      `/content/episode-detail/${params.id}`,
      config
    );
  },
  getContentDetail: (
    params: IReqContentDetail,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResContentDetail>(
      `/content/detail/${params.id}`,
      config
    );
  },
  getRecentlyWatched: (
    params?: IReqRecentlyWatched,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResRecentlyWatched>("/content/recently-watched", {
      ...config,
      params,
    });
  },
  saveRecentlyWatched: (
    params?: IReqSaveRecentlyWatched,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.post<boolean>("/content/recently-watched", {
      ...config,
      params,
    });
  },
  deleteRecentlyReads: (
    body?: IReqDeleteRecentlyReads,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.delete<boolean>("/content/recently-watched", {
      ...config,
      data: body,
    });
  },
  searchContentList: (
    params?: IReqContentList,
    config?: AxiosRequestConfig
  ) => {
    return axiosInstance.get<TResContentList>("/content/search", {
      ...config,
      params,
    });
  },
};
