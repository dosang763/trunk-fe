import { IMetaPage, IResponseData, TRequestPage } from "../../services/type";

export interface ICategoryData {
  data: ICategory[];
}
export interface ICategory {
  id: number;
  name: string;
  title: string;
  description: string;
}
export interface IFaqData {
  data: IFaq[];
  pagination: IMetaPage;
}
export interface IFaq {
  id: number;
  title: string;
  content: string;
  category: ICategory;
  viewCount: number;
  createdAt: Date;
}

export type TFaqParams = TRequestPage & {
  categoryId: number;
};
export type TFaqResponse = IResponseData<IFaqData>;
export type TFaqDetailParams = {
  id: number;
};
export type TCategoryResponse = IResponseData<ICategoryData>;
export type TFaqDetailResponse = IResponseData<IFaq>;
