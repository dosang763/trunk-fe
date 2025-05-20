export type TDataTermOfService = {
  id: number;
  title: string;
  uniqueIdentifierName: string;
  name: string;
  content: string;
  views: string;
  status: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type TResoureReturn = {
  type: string;
  message: string;
  success: boolean;
  data: TDataTermOfService[];
};

export type TResourceParams = {
  type: string;
  customerServiceCategoryId?: number;
};

export type NotificationParams = {
  limit: number;
  page: number;
  fromTime: string;
  toTime: string;
};

export type TNotificationsItem = {
  id: number;
  adminId: number;
  title: string;
  name: string;
  description: string;
  views: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  publishDate: string;
};

export type TNotificationsReturn = {
  type: string;
  message: string;
  success: boolean;
  data: TNotificationsItem[];
  total: number;
};

export type TNofiticationIndividual = {
  id: number;
  adminId: number;
  title: string;
  name: string;
  description: string;
  views: number;
  status: string;
  statusManual: null | string;
  publishDate: string;
  userIds: string;
  startTheActiveTime: string;
  endTheActiveTime: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: null | string;
};

export type TNotificationIndividualReturn = {
  data: TNofiticationIndividual;
  type: string;
  message: string;
  success: boolean;
};

export type TNotificationsDetailReturn = {
  type: string;
  message: string;
  success: boolean;
  data: TNotificationsItem;
};

export type TCategoriesItem = {
  id: number;
  title: string;
  createdAt: string;
  deletedAt: string;
};

export type ICustomerServiceCategoriesReturn = {
  type: string;
  message: string;
  success: boolean;
  data: TCategoriesItem[];
};

export type TDataSubmitQA = {
  customerServiceCategoryId: number | string | null;
  title: string;
  description: string;
  files?: string[] | null;
};

export type TParamsUploadImage = {
  folder: "customer" | "common";
  formData: FormData;
};

export type TDataReturnQAPost = {
  type: string;
  message: string;
  success: string;
  data: boolean;
};

export type TUploadImageReturn = {
  type: string;
  message: string;
  success: boolean;
  data: {
    path: string;
  };
};

export type TGetQAParams = {
  limit?: number;
  page?: number;
};

interface IAdminResponseQA {
  id: number;
  username: string;
}

export type TResponseAQ = {
  admin: IAdminResponseQA;
  adminId: number;
  createdAt: string;
  deletedAt: string;
  id: number;
  questionId: number;
  response: string;
  responseCompletedTime: string | null;
  status: "pending" | "processing" | "complete" | "complete_add" | "automated_reply";
  updatedAt: string;
  files: string[];
};

export type ItemQA = {
  id: number;
  userId: number;
  status: string;
  title: string;
  description: string;
  files: string[];
  responseCheckTime: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  res: TResponseAQ[];
  fileArr: string[];
};

export type TQADataReturn = {
  data: ItemQA[];
};

export type TNotificationIndividual = {
  id: number;
  adminId: number;
  title: string;
  name: string;
  description: string;
  views: string;
  status: string;
  publishDate: string;
  userIds: string;
  startTheActiveTime: string;
  endTheActiveTime: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};
