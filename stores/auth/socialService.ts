import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TSocialLoginError =
  | "this_account_has_been_deleted"
  | "user_sanction_not_expired";

interface SocialLoginErrorState {
  error: TSocialLoginError | undefined;
}

const initialState: SocialLoginErrorState = {
  error: undefined,
};

export const socialLoginErrorSlice = createSlice({
  name: "socialLoginError",
  initialState,
  reducers: {
    setSocialLoginError: (state, action: PayloadAction<TSocialLoginError>) => {
      state.error = action.payload;
      if (typeof window !== "undefined") {
        if (action.payload) {
          localStorage.setItem("social_login_error", action.payload);
        } else {
          localStorage.removeItem("social_login_error");
        }
      }
    },
    syncSocialLoginErrorFromStorage: (state) => {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem(
          "social_login_error"
        ) as TSocialLoginError;
        state.error = stored ?? undefined;
      }
    },
    clearSocialLoginError: (state) => {
      state.error = undefined;
      if (typeof window !== "undefined") {
        localStorage.removeItem("social_login_error");
      }
    },
  },
});

export const {
  setSocialLoginError,
  syncSocialLoginErrorFromStorage,
  clearSocialLoginError,
} = socialLoginErrorSlice.actions;

export default socialLoginErrorSlice.reducer;
