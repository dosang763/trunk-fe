import { IResponseData } from "../../type";
import { ContentSettingInfo } from "../ContentService.type";

export interface Author {
  id: number;
  name: string;
}

export interface Language {
  id: number;
  key: string;
  value: string;
}

export interface Content {
  id: number;
  title: string;
  description: string;
  imagePc: string;
  imagePcNonAdult: string;
  imageMobile: string;
  imageMobileNonAdult: string;
  author: Author;
  isAdult: boolean;
  viewCount: number;
  likeCount: number;
  episodeCount: number;
  contentGenreOrder: number;
  expectedReleaseDate: string;
  haveNewEpisode: boolean;
  isLiked: boolean;
  language: Language;
}

export interface IGenreContent {
  id: number;
  name: string;
  adultName: string;
  type: "display" | "content" | string;
  order: number;
  totalContentCount: number;
  contents: Content[];
}

export interface Content {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  expectedReleaseDate: string;
  status: string;
  viewCount: number;
  isFifteen: boolean;
  isAdult: boolean;
  contentSettings?: ContentSettingInfo[];
  haveNewEpisode: boolean;
  isLiked: boolean;
  language: Language;
  countEpisode: number;
  countUserContent: number;
  paymentType?: string;
  countView: number;
}

export type TResContentGenreList = IResponseData<IGenreContent[]>;
