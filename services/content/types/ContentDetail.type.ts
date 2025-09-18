import { ContentSettingType, SettingGroup, STATUS } from "@/constants/enum";
import { IResponseData } from "../../type";
import { IContent } from "./Content.type";
import { IProfile } from "@/stores/auth/AuthService.type";

export interface IContentDetail {
  content: ContentDetail;
  recentlyContents: null;
}

export interface ContentDetail {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  expectedReleaseDate: string;
  author: AuthorInfo;
  genre: GenreInfo;
  status: string;
  viewCount: number;
  contentSettings: ContentSettingInfo[];
  episodes: EpisodeInfo[];
  userContents: ContentSettingInfo[];
  isFinish: boolean;
}

export interface ContentSettingInfo {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  setting?: SettingInfo;
  status: STATUS;
  type: ContentSettingType;
  lastUpdateTime?: string;
  episode?: EpisodeInfo;
  user?: IProfile;
  content?: IContent;
}

export interface SettingInfo {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  key: string;
  value: string;
  group: SettingGroup;
  order: number;
  status: STATUS;
}

export interface AuthorInfo {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  email: string;
  bankNumber: string;
  memo: string;
}

export interface EpisodeInfo {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  episodeNumber: number | null;
  episodeString: string;
  title: string;
  expectedReleaseDate: string;
  thumbnail: string;
  noneUserViewing: boolean;
  viewCount: number;
  paymentType: string;
  paymentUnit: string;
  paymentAmount: null;
  bgColor: string;
}

export interface GenreInfo {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
}

export type TResContentDetail = IResponseData<IContentDetail>;

export type IReqContentDetail = {
  id: number;
};
