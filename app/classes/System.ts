export type TSystemSettingData = {
  accessPage: number;
  imageAccessPageOff: string | null;
  isShowToomicsComics?: boolean;
};

export type TResponseSystemSettingData = {
  data: TSystemSettingData;
};
