import { ContentSettingType, SettingGroup, STATUS } from "@/constants/enum";
import { IResponseData } from "../../type";
import { IContent } from "./Content.type";
import { IProfile } from "@/stores/auth/AuthService.type";

export interface IContentDetail {
  content: DataContent;
  recentlyContents: Content[];
  likeInfo: LikeInfo;
}

export interface DataContent {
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
  author: Author;
  genre: Genre;
  isAdult: boolean;
  status: string;
  viewCount: number;
  likeCount: number;
  contentSettings: ContentSetting[];
  episodes: Episode[];
  userContents: Content[];
  isFinish: boolean;
  language: Language;
  totalEpisodeCount: number;
  contentGenres: ContentGenre[];
  exclusiveness: string;
  isFifteen: boolean;
  mainBanner: string;
  contentLanguages: ContentLanguage[];
}
export interface ContentGenre {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  contentId: number;
  genreId: number;
  genre: Genre | null;
  order: number;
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

export interface ContentLanguage {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  contentId: number;
  languageId: number;
  language: Language | null;
  order: number;
}

export interface Author {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  createdAtTimestamp: string;
  updatedAtTimestamp: string;
  name: string;
  email: null;
  bankNumber: null;
  memo: null;
}

export interface ContentSetting {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  createdAtTimestamp: null;
  updatedAtTimestamp: null;
  setting: Language;
  status: string;
  type: string;
}

export interface Language {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  createdAtTimestamp: string;
  updatedAtTimestamp: string;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
}

export interface Episode {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  episodeNumber: number;
  status: string;
  episodeString: string;
  title: string;
  expectedReleaseDate: string;
  thumbnail: string;
  thumbnailNonAdult: string;
  noneUserViewing: boolean;
  viewCount: number;
  paymentType: string;
  paymentUnit: string;
  paymentAmount: null;
  bgColor: string;
  isNewEpisode: boolean;
}

export interface UserContent {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  type: string;
  status: string;
  ipAddress: string;
  userAgent: string;
  platform: string;
  browser: string;
  os: string;
  lastUpdateTime: string;
  language: string;
  episode: Episode;
}

export interface LikeInfo {
  isLiked: boolean;
  likeCount: number;
}

export interface ContentSetting {
  id: number;
  deletedAt: null;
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

export interface Content {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  type: string;
  status: string;
  ipAddress: string;
  userAgent: string;
  platform: string;
  browser: string;
  os: string;
  lastUpdateTime: string;
  language: null;
  episode?: Episode;
  user?: User;
  content?: RecentlyContentContent;
  totalEpisodeCount: number;
}

export interface RecentlyContentContent {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  expectedReleaseDate: string;
  isAdult: boolean;
  status: string;
  viewCount: number;
  likeCount: number;
}

export interface User {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  email: string;
  password: string;
  status: string;
  forgotPasswordToken: null;
  forgotPasswordTokenExpiresAt: null;
  signUpIp: string;
  verificationIp: null;
  verifiedAt: null;
  platform: string;
  initialRef: string;
  ref: string;
  gender: string;
  agreeUseInfomation: boolean;
  agreeUseInfomationAt: null;
  isMatureContent: boolean;
  isAdultVerified: boolean;
  countAdultVerified: number;
  language: string;
}

export interface LikeInfo {
  isLiked: boolean;
  likeCount: number;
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
  thumbnailNonAdult: string;
  noneUserViewing: boolean;
  viewCount: number;
  paymentType: string;
  paymentUnit: string;
  paymentAmount: null;
  bgColor: string;
  enableEpisodeString?: boolean;
  isNewEpisode?: boolean;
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
