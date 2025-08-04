import { LEGAL_TYPE } from "@/constants/enum";
import { IResponseData } from "../../services/type";

export interface ILegalData {
  status: string;
  message: string;
  data: ILegal[];
}
export interface ILegalDetailByNameData {
  status: string;
  message: string;
  data: ILegal;
}

export interface ILegal {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  title: string;
  name: string;
  adminId: number;
  viewCount: number;
  status: string;
  content: string;
  type: string;
  version: string;
}

export type TLegalParams = {
  type: LEGAL_TYPE;
};
export type TLegalDetailByNameParams = {
  identifier: string;
};
export type TLegalResponse = IResponseData<ILegalData>;
export type TLegalDetailByNameResponse = IResponseData<ILegalDetailByNameData>;
