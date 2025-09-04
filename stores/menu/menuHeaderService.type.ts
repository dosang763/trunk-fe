export interface IResMenuHeader {
  statusCode: number;
  message: string;
  data: IMenuHeaderItem[];
  timestamp: Date;
  duration: string;
}

export interface IMenuHeaderItem {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
  metadata: any[];
}
