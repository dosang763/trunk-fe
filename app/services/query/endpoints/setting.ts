import { SettingGroup } from "@/app/classes/API-enum";
import api from "../api";
import {
  TSettingAccessPageResponse,
  TSettingImageAccessPageResponse,
  TSettingLinkTreeResponse,
  TSettingLinkTreeWhitepaperResponse,
  TSettingMenuResponse,
} from "./setting.type";

type SettingGroupReturnTypeMap = {
  [SettingGroup.UI_MENU]: TSettingMenuResponse;
  [SettingGroup.ACCESS_PAGE]: TSettingAccessPageResponse;
  [SettingGroup.IMAGE_ACCESS_PAGE]: TSettingImageAccessPageResponse;
  [SettingGroup.LINK_TREE]: TSettingLinkTreeResponse;
  [SettingGroup.LINK_TREE_WHITEPAPER]: TSettingLinkTreeWhitepaperResponse;
};

const settingAPI = api.injectEndpoints({
  endpoints: (builder) => ({
    getSettingUser: builder.query<SettingGroupReturnTypeMap[SettingGroup], SettingGroup>({
      query: (group) => ({
        url: `/setting/${group}`,
      }),
    }),
  }),
  overrideExisting: false,
});

export default settingAPI;
