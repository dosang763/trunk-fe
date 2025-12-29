import {
  ContentSettingType,
  DISPLAY_TYPE,
  EDAYS,
  SETTING_KEY,
  SettingGroup,
  SORT_BY,
  SORT_DIRECTION,
  STATUS,
} from "@/constants/enum";
import { IMetaPage, IResponseData, TRequestPage } from "../type";
import { IEpisode } from "./types/Episode.type";
import { IContent, TContentSearchData } from "./types/Content.type";
import { IContentWatched } from "@/stores/content/contentWatchedSlice";

export type TReqContentBanner = {
  type: DISPLAY_TYPE;
};

export type IReqDailyCalendar = Partial<TRequestPage> & {
  key: EDAYS | string;
  limit?: number;
};

export interface IContentData extends IMetaPage {
  contents: IDataContent[];
}

export interface IContentDataComic extends IMetaPage {
  contents: IContentContent[];
}

export type TResContentDailyCalendar = IResponseData<IContentData>;

export interface IDataContent {
  id: number;
  key: string;
  value: string;
  contents: IContentContent[];
  episodeCount: number;
}

export interface IContentContent {
  id: number;
  title: string;
  imagePc: string;
  imagePcNonAdult: string;
  imageMobile: string;
  imageMobileNonAdult: string;
  expectedReleaseDate: string;
  episodeCount: number;
  author: Author;
  haveNewEpisode: boolean;
  genre: Genre[];
  exclusiveness: string;
  isFifteen: boolean;
  isAdult: boolean;
  mainBanner: null | string;
  mainBannerNonAdult: null | string;
  isLiked: boolean;
  contentSettings: ContentSettingInfo[];
  userContents: ContentSettingInfo[];
  countEpisode: number;
  countUserContent: number;
  paymentType?: string;
  countView: number;
  description: string;
}

export interface Author {
  id: number;
  name: string;
}

export interface ContentSetting {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  setting: Setting;
  status: string;
  type: string;
}

export interface Setting {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
}

export interface Genre {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  name: string;
  type: string;
  order: number;
  lightColor: string;
  darkColor: string;
}

export interface Author {
  id: number;
  name: string;
}

export interface ContentSettingInfo {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  setting?: SettingInfo;
  status: STATUS;
  type: ContentSettingType;
}

export interface SettingInfo {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  key: string;
  value: string;
  group: SettingGroup;
  order: number;
  status: STATUS;
}

export type IReqContentClassification = Partial<TRequestPage> & {
  settingKey?: SETTING_KEY;
  genreId?: number;
};

export type TResContentClassification = IResponseData<IContentData>;

export interface IDisplayBanner {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  type: string;
  status: string;
  order: number;
  content: IContentBanner;
  genre: Genre;
}

export interface IContentBanner {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imagePcNonAdult: string;
  imageMobile: string;
  imageMobileNonAdult: string;
  expectedReleaseDate: string;
  status: string;
  viewCount: number;
  mainBanner: string;
  mainBannerNonAdult: string;
  isAdult: boolean;
}

export type TResContentBanner = IResponseData<{
  displays: IDisplayBanner[];
}>;

export interface IReqRecentlyWatched extends Partial<TRequestPage> {
  sortBy?: SORT_BY;
  sortOrder?: SORT_DIRECTION;
  searchTitle?: string;
}

export interface IRecentlyWatched {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  type: string;
  status: string;
  lastUpdateTime: string;
  episode: Omit<IEpisode, "content" | "images">;
  content: IContent;
}

export type TResRecentlyWatched = IResponseData<{
  userContents: IRecentlyWatched[];
}>;

export interface IReqSaveRecentlyWatched {
  contentIds: IContentWatched[];
}

export interface IParamsRecentlyRead {
  contentId: number;
  episodeId: number;
}
export interface IReqDeleteRecentlyReads {
  contentIds: IParamsRecentlyRead[];
}
export interface IReqContentList {
  keyword?: string;
  genreId?: number;
  authorId?: number;
  status?: STATUS;
  isAdult?: boolean;
  limit: number;
  page: number;
}
export type IDataContentList = IMetaPage & {
  contents: TContentSearchData[];
};
export type TResContentList = IResponseData<IDataContentList>;

export type IReqComicPopular = Partial<TRequestPage> & {
  genreId?: number;
};
export type IComicPopularData = IMetaPage & {
  contents: IContentContent[];
};
export type TResComicPopular = IResponseData<IComicPopularData>;

export type IReqComicForYou = Partial<TRequestPage>;
export type IComicForYouData = IMetaPage & {
  contents: IContentContent[];
};
export type TResComicForYou = IResponseData<IComicForYouData>;

export type IReqComicRecent = Partial<TRequestPage>;
export type IComicRecentData = IMetaPage & {
  contents: IContentContent[];
};
export type TResComicRecent = IResponseData<IComicRecentData>;
