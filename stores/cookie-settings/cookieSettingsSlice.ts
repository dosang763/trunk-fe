import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
export type TcookieSettingsState = {
  isAnalyticalCookies: boolean;
  isFunctionalCookies: boolean;
  isFirstVisit: boolean;
};

const initialState: TcookieSettingsState = {
  isAnalyticalCookies: false,
  isFunctionalCookies: false,
  isFirstVisit: true,
};

const _setIsAnalyticalCookies: CaseReducer<
  TcookieSettingsState,
  PayloadAction<boolean>
> = (state, action) => {
  state.isAnalyticalCookies = action.payload;
};
const _setIsFunctionalCookies: CaseReducer<
  TcookieSettingsState,
  PayloadAction<boolean>
> = (state, action) => {
  state.isFunctionalCookies = action.payload;
};
const _setIsFirstVisit: CaseReducer<
  TcookieSettingsState,
  PayloadAction<boolean>
> = (state, action) => {
  state.isFirstVisit = action.payload;
};

const cookieSettingsSlice = createSlice({
  name: "cookieSettingsSlice",
  initialState,
  reducers: {
    setIsAnalyticalCookies: _setIsAnalyticalCookies,
    setIsFunctionalCookies: _setIsFunctionalCookies,
    setIsFirstVisit: _setIsFirstVisit,
  },
  extraReducers: () => {
    // builder
    //   .addCase(getDailyCalendar.pending, () => {})
    //   .addCase(getDailyCalendar.fulfilled, (state, action) => {
    //     state.dailyCalendar = action.payload;
    //     state.dailyCalendarPreview = action.payload.contents?.[0];
    //   })
    //   .addCase(getDailyCalendar.rejected, () => {});
  },
});

const { reducer, actions } = cookieSettingsSlice;

export const cookieSettingsActions = actions;
export const cookieSettingsAsyncActions = {};

export default reducer;
