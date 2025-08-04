import { LOCAL_STORAGE_KEYS } from "@/classes/Storage";
import { ThemeMode } from "@/constants/enum";
import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

const THEMES = ["dark", "light", "system"] as const;
export function isTheme(type: string): type is ThemeMode {
  return THEMES.includes(type as ThemeMode);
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
};

const initialState: TAccessibilityState = {
  bMenuOn: false,
  bSidebarOn: true,
  bMobileSidebarOn: false,
  bLanguagePanelOn: false,
  isLoading: false,
  theme: ThemeMode.LIGHT,

  isExpandQuickPanel: false,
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
  },
});
const { actions, reducer } = accessibilitySlice;
export const accessibilityActions = actions;

export default reducer;
