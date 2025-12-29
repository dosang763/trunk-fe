import { IAuthor } from "./Author.type";
import { IGenre } from "./Genre.type";
import { ContentSettingType, STATUS } from "@/constants/enum";

export interface IContent {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imagePcNonAdult: string;
  imageMobile: string;
  imageMobileNonAdult: string;
  expectedReleaseDate: string;
  author: IAuthor;
  genre: IGenre;
  status: string;
  viewCount: number;
  isAdult: boolean;
  countEpisode: number;
  countUserContent: number;
  paymentType?: string;
  isLiked?: boolean;
}

export type TComic = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imagePcNonAdult: string;
  imageMobile: string;
  imageMobileNonAdult: string;
  expectedReleaseDate: string;
  author: AuthorInfo;
  genre: GenreInfo;
  status: string;
  contentSettings: ContentSettings[];
  episodes: unknown[];
  settingLanguage: Setting;
  settingClassification: Setting[];
  settingDate: Setting[];
};
export type TContentSearchData = {
  id: number;
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  imagePcNonAdult: string;
  imageMobileNonAdult: string;
  isAdult: boolean;
  viewCount: number;
  expectedReleaseDate: string;
  status: STATUS;
  genre: GenreInfo;
  author: AuthorInfo;
  episodeCount: number;
  countUserContent: number;

  settingLanguage: Setting;
  settingClassification: Setting[];
  settingDate: Setting[];
  userContent: null;
  lastWatchedEpisode: null;
  isFifteen: boolean;
  isLiked: boolean;
  haveNewEpisode: boolean;
};

export interface AuthorInfo {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  name: string;
  email: string;
  bankNumber: string;
  memo: string;
}

export interface GenreInfo {
  createdAt: string;
  deletedAt: null;
  id: number;
  name: string;
  updatedAt: string;
}

export interface ContentSettings {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  setting: SettingClass;
  status: STATUS;
  type: ContentSettingType;
}

export interface Setting {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  setting: SettingClass;
  status: string;
  type: string;
}

export interface SettingClass {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
}
