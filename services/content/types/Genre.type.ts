import { IResponseData } from "@/services/type";

export interface IGenre {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  lightColor: string;
  darkColor: string;
  type: string;
  order: number;
  contentCount: number;
}
export type TResGenreList = IResponseData<IGenre[]>;
