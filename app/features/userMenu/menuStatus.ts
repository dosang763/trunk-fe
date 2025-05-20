import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TMenuStatusState = {
  menuStatus: [];
};

const initialState: TMenuStatusState = {
  menuStatus: [],
};

const _changeMenuStatus: CaseReducer<TMenuStatusState, PayloadAction<[]>> = (state, action) => {
  state.menuStatus = action.payload;
};

const menuStatusSlice = createSlice({
  name: "menuStatusSlice",
  initialState,
  reducers: {
    changeMenuStatus: _changeMenuStatus,
  },
});

export const menuStatusSliceActions = menuStatusSlice.actions;
export default menuStatusSlice.reducer;
