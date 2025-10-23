export interface IMeta {
  duration: string;
  message: string;
  statusCode: number;
  timestamp: string;
}

export interface IData<Data> extends IMeta {
  data: Data;
}

export type IResponseData<Data> = IData<Data>;

export type IDataWithPage<Data> = {
  data: Data;
  total: number;
  totalPages: number;
  currentPage: number;
  limit: number;
};

export interface IMetaPage {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type IErrorResponse = {
  key: string;
  error: string;
  message: string;
  statusCode: number;
};

export type TRequestPage = {
  page: number;
  limit: number;
};
