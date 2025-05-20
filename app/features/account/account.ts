import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TAccounState = {
  account: string;
};

const initialState: TAccounState = {
  account: "",
};

const _changeAccount: CaseReducer<TAccounState, PayloadAction<string | undefined>> = (
  state,
  action,
) => {
  state.account = action.payload ? action.payload : "";
};

const accountSlice = createSlice({
  name: "accountSlice",
  initialState,
  reducers: {
    changeAccount: _changeAccount,
  },
});

export default accountSlice.reducer;
export const accountSliceActions = accountSlice.actions;
