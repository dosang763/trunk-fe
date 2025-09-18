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
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  expectedReleaseDate: string;
  status: string;
  viewCount: number;
}

export interface Image {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  path: string;
}

export type TResEpisodeDetail = IResponseData<IEpisode>;

export type IReqEpisodeDetail = {
  id: number;
};
