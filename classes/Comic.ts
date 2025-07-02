import { ContentSettingType, STATUS } from "@/constants/enum";

export type TComic = {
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
  contentSettings: ContentSettings[];
  episodes: unknown[];
  settingLanguage: Setting;
  settingClassification: Setting[];
  settingDate: Setting[];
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
