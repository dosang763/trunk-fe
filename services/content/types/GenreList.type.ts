import { IResponseData } from "../../type";

export interface IGenreContent {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  name: string;
  displays: Display[];
}

export interface Display {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  type: string;
  status: string;
  order: number;
  content: Content;

  countEpisode: number;
  countUserContent: number;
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
}

export type TResContentGenreList = IResponseData<{
  genres: IGenreContent[];
}>;
