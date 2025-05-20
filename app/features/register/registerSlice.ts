import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TActionStage } from "../../classes/API";
import { TLoginForm } from "../../classes/Auth";
import authApi from "../../services/query/endpoints/auth";

export type TRegisterState = {
  draft: Partial<TLoginForm>;
  bRegistering?: TActionStage;
  token?: string;
};

const initialState: TRegisterState = {
  draft: {
    email: "",
    password: "",
  },
};

const _setDraft: CaseReducer<TRegisterState, PayloadAction<Partial<TLoginForm>>> = (
  state,
  action,
) => {
  state.draft = action.payload;
};

const registerSlice = createSlice({
  name: "registerSlice",
  initialState,
  reducers: {
    setDraft: _setDraft,
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.register.matchPending, (state) => {
      state.bRegistering = "pending";
    });
    builder.addMatcher(authApi.endpoints.register.matchFulfilled, (state) => {
      state.bRegistering = "fulfilled";
    });
    builder.addMatcher(authApi.endpoints.register.matchRejected, (state) => {
      state.bRegistering = "rejected";
      state.token = undefined;
    });
  },
});

export const registerActions = registerSlice.actions;
export const registerAsyncActions = {};

export default registerSlice.reducer;
