import { IResponseData } from "../../type";

export interface IEpisode {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  episodeNumber: null;
  episodeString: string;
  title: string;
  expectedReleaseDate: Date;
  thumbnail: string;
  noneUserViewing: boolean;
  viewCount: number;
  paymentType: string;
  paymentUnit: string;
  paymentAmount: null;
  bgColor: string;
  content: Content;
  images: Image[];
}

export interface Content {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  createdAtTimestamp: string;
  updatedAtTimestamp: string;
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  expectedReleaseDate: string;
  isAdult: boolean;
  status: string;
  viewCount: number;
  likeCount: number;
  exclusiveness: string;
  isFifteen: boolean;
  mainBanner: string;
  contentSettings: ContentSetting[];
  language: Language;
}

export interface ContentSetting {
  id: number;
  createdAt: Date;
  updatedAt: Date;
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

export interface Image {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  createdAtTimestamp: string;
  updatedAtTimestamp: string;
  path: string;
  order: number;
}

export type TResEpisodeDetail = IResponseData<IEpisode>;

export type IReqEpisodeDetail = {
  id: number;
};
