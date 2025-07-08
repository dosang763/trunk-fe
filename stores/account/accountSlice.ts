import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
export type TAccountState = {
  isStepDeleteAccount: boolean;
};

const initialState: TAccountState = {
  isStepDeleteAccount: false,
};

const _setIsStepDeleteAccount: CaseReducer<
  TAccountState,
  PayloadAction<boolean>
> = (state, action) => {
  state.isStepDeleteAccount = action.payload;
};

const accountSlice = createSlice({
  name: "accountSlice",
  initialState,
  reducers: {
    setIsStepDeleteAccount: _setIsStepDeleteAccount,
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

const { reducer, actions } = accountSlice;

export const accountActions = actions;
export const accountAsyncActions = {
  // getDailyCalendar,
};

export default reducer;
