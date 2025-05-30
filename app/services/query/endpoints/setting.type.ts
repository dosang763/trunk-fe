export type TSettingMetadataItem = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  key: string;
  value: string;
};

export type TSettingItem = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: "active" | "inactive" | string;
  metadata: TSettingMetadataItem[];
};

export type TSettingMenuResponse = {
  statusCode: number;
  message: string;
  data: TSettingItem[];
  timestamp: string;
  duration: string;
};

export type TSettingLinkTreeResponse = {
  statusCode: number;
  message: string;
  data: TSettingItem[];
  timestamp: string;
  duration: string;
};

export type TSettingAccessPageItem = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
  metadata: TSettingMetadataItem[];
};

export type TSettingAccessPageResponse = {
  statusCode: number;
  message: string;
  data: TSettingAccessPageItem;
  timestamp: string;
  duration: string;
};

export type TSettingLinkTreeWhitepaperItem = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
  metadata: TSettingMetadataItem[];
};

export type TSettingLinkTreeWhitepaperResponse = {
  statusCode: number;
  message: string;
  data: TSettingLinkTreeWhitepaperItem;
  timestamp: string;
  duration: string;
};

export type TSettingImageAccessPageItem = {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
  metadata: TSettingMetadataItem[];
};

export type TSettingImageAccessPageResponse = {
  statusCode: number;
  message: string;
  data: TSettingImageAccessPageItem;
  timestamp: string;
  duration: string;
};
