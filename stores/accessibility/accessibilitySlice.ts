import { LOCAL_STORAGE_KEYS } from "@/classes/Storage";
import { ThemeMode } from "@/constants/enum";
import { routing } from "@/i18n/routing";
import { SettingService } from "@/services/setting/SettingService";
import { IReqSetting } from "@/services/setting/SettingService.type";
import {
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";

const THEMES = ["dark", "light", "system"] as const;
export function isTheme(type: string): type is ThemeMode {
  return THEMES.includes(type as ThemeMode);
}

export interface Ilanguage {
  id: number;
  code: string;
  label: string;
  currency: string;
  locale: string;
}

export type TAccessibilityState = {
  bMenuOn: boolean;
  bSidebarOn: boolean;
  bMobileSidebarOn: boolean;
  bLanguagePanelOn: boolean;
  theme: ThemeMode;
  sanction?: boolean;
  isLoading?: boolean;

  isExpandQuickPanel: boolean;
  languageDisplayList: Ilanguage[];
};

const initialState: TAccessibilityState = {
  bMenuOn: false,
  bSidebarOn: true,
  bMobileSidebarOn: false,
  bLanguagePanelOn: false,
  isLoading: false,
  theme: ThemeMode.LIGHT,

  isExpandQuickPanel: false,
  languageDisplayList: [
    {
      id: -1,
      code: routing.defaultLocale,
      label: "English",
      currency: "usd",
      locale: "en-US",
    },
  ],
};

const _toggleMenu: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  state.bMenuOn = action.payload ?? !state.bMenuOn;
};
const _hiddenMenu: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state) => {
  state.bMenuOn = false;
};
const _toggleSidebar: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  state.bSidebarOn = action.payload ?? !state.bSidebarOn;
};
const _toggleMobileSidebar: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  state.bMobileSidebarOn = action.payload ?? !state.bMobileSidebarOn;
};
const _toggleLanguagePanel: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  state.bLanguagePanelOn = action.payload ?? !state.bLanguagePanelOn;
};
const _turnOffAllMenu: CaseReducer<TAccessibilityState> = (state) => {
  state.bLanguagePanelOn = false;
  state.bMenuOn = false;
  // state.bSidebarOn = false;
};
const _toggleTheme: CaseReducer<TAccessibilityState> = (state) => {
  let theme: ThemeMode;
  if (state.theme === ThemeMode.LIGHT) {
    theme = ThemeMode.DARK;
  } else if (state.theme === ThemeMode.DARK) {
    theme = ThemeMode.SYSTEM;
  } else {
    theme = ThemeMode.LIGHT;
  }
  state.theme = theme;
  window.localStorage.setItem(LOCAL_STORAGE_KEYS.theme, theme);
};
const _toggleSanction: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  const sanction = action.payload ?? !state.sanction;
  state.sanction = sanction;
};
const _setLoading: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  state.isLoading = action.payload;
};
const _setTheme: CaseReducer<TAccessibilityState, PayloadAction<ThemeMode>> = (
  state,
  action
) => {
  const theme = action.payload;
  state.theme = theme;
};
const _setIsExpandQuickPanel: CaseReducer<
  TAccessibilityState,
  PayloadAction<boolean | undefined>
> = (state, action) => {
  state.isExpandQuickPanel = action.payload ?? !state.isExpandQuickPanel;
};
const _setlanguageDisplayList: CaseReducer<
  TAccessibilityState,
  PayloadAction<Ilanguage[]>
> = (state, action) => {
  state.languageDisplayList = action.payload;
};
const getlanguageSupportList = createAsyncThunk(
  "accessibility/getListSupportlist",
  async (params: IReqSetting, { rejectWithValue }) => {
    try {
      const response = await SettingService.getSettings(params);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const accessibilitySlice = createSlice({
  name: "accessibility",
  initialState,
  reducers: {
    setTheme: _setTheme,
    hiddenMenu: _hiddenMenu,
    toggleMenu: _toggleMenu,
    toggleSidebar: _toggleSidebar,
    toggleMobileSidebar: _toggleMobileSidebar,
    toggleLanguagePanel: _toggleLanguagePanel,
    turnOffAllMenu: _turnOffAllMenu,
    toggleTheme: _toggleTheme,
    toggleSanction: _toggleSanction,
    setLoading: _setLoading,

    setIsExpandQuickPanel: _setIsExpandQuickPanel,
    setlanguageDisplayList: _setlanguageDisplayList,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getlanguageSupportList.pending, () => {})
      .addCase(getlanguageSupportList.fulfilled, (state, action) => {
        state.languageDisplayList =
          action.payload?.map((i) => ({
            id: i.id,
            code: i?.key?.toLowerCase(),
            label: i.value,
            locale: i?.locale?.toLowerCase(),
            currency:
              i.metadata?.filter((i) => i.key === "currency")[0]?.value || "",
          })) || [];
      })
      .addCase(getlanguageSupportList.rejected, (state) => {});
  },
});
const { actions, reducer } = accessibilitySlice;
export const accessibilityActions = actions;
export const accessibilityAsyncActions = {
  getlanguageSupportList,
};

export default reducer;
