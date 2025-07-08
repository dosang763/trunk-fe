import { IAuthor } from "./Author.type";
import { IGenre } from "./Genre.type";

export interface IContent {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  title: string;
  description: string;
  imagePc: string;
  imageMobile: string;
  expectedReleaseDate: string;
  author: IAuthor;
  genre: IGenre;
  status: string;
  viewCount: number;

  countEpisode: number;
  countUserContent: number;
}
