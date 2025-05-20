import { createSlice, CaseReducer, PayloadAction } from "@reduxjs/toolkit";
import { TActionStage } from "../../classes/API";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { TUserInformation } from "../../classes/User";
import authApi from "../../services/query/endpoints/auth";
import userApi from "../../services/query/endpoints/user";
import { isTheme } from "../accessibility/accessibilitySlice";
import { TRoute } from "../route/routeSlice";

export type TLoginError = {
  email?: string;
  password?: string;
  type?: string;
};

type ForgotPasswordErrors = {
  message?: string;
  conflict?: string;
};

export type ForgotPasswordPayload = {
  email: string;
  callback?: () => void;
};

export type TypeQuery = "true" | "false";

type TPermissionQuery = {
  levelUpCharacter: boolean;
  listCharacter: boolean;
  listEquipment: boolean;
  makeCharacterOffer: boolean;
  makeEquipmentOffer: boolean;
  minting: boolean;
  purchaseCharacter: boolean;
  purchaseEquipment: boolean;
  readToEarn: boolean;
  upgradeEquipment: boolean;
};

export type TAuthState = {
  bGreeting?: boolean;
  bLoggingOut?: boolean;
  bLogging?: TActionStage;
  isAuth?: string;
  user?: TUserInformation;
  email?: string;
  loginError?: TLoginError;
  previousRoute?: TRoute;
  bLoadingForgotPassword?: TActionStage;
  forgotPasswordErrors?: ForgotPasswordErrors;

  bLoadingResetPassword?: TActionStage;
  bResetPasswordTokenExpired?: boolean;

  verifyEmailToken?: boolean;

  authPermission: TPermissionQuery;
};

const initialState: TAuthState = {
  authPermission: {
    levelUpCharacter: false,
    listCharacter: false,
    listEquipment: false,
    makeCharacterOffer: false,
    makeEquipmentOffer: false,
    minting: false,
    purchaseCharacter: false,
    purchaseEquipment: false,
    readToEarn: false,
    upgradeEquipment: false,
  },
};

const _setToken: CaseReducer<TAuthState, PayloadAction<string | undefined>> = (state, action) => {
  state.isAuth = action.payload;
};

const _setPreviousRoute: CaseReducer<TAuthState, PayloadAction<TRoute>> = (state, action) => {
  state.previousRoute = action.payload;
};

const _clearPreviousRoute: CaseReducer<TAuthState, PayloadAction<TRoute>> = (state) => {
  state.previousRoute = undefined;
};

const _resetLoginErrors: CaseReducer<TAuthState> = (state) => {
  state.loginError = undefined;
};

const _setProfile: CaseReducer<TAuthState, PayloadAction<TUserInformation | undefined>> = (
  state,
  action,
) => {
  state.user = action.payload;
};

const _startLogout: CaseReducer<TAuthState> = (state) => {
  state.bLoggingOut = true;
};

const _logout: CaseReducer<TAuthState> = (state) => {
  state.isAuth = undefined;
  state.previousRoute = undefined;
  state.bLoggingOut = undefined;
  const theme = window.localStorage.getItem(LOCAL_STORAGE_KEYS.theme) || "";
  const listAccountOfAllEmail =
    window.localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountOfAllEmail) || "";
  const messageStorage = window.localStorage.getItem(LOCAL_STORAGE_KEYS.message);
  const errorStorage = window.localStorage.getItem(LOCAL_STORAGE_KEYS.error);
  const userActive = localStorage.getItem("userActive");
  const ref = window.localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
  const currentDay = window.localStorage.getItem("currentDay");
  const listUserIdSignin = window.localStorage.getItem("listUserIdSignin");
  const firstLogin = window.localStorage.getItem("firstLogin");
  window.localStorage.clear();
  if (userActive) {
    localStorage.setItem("userActive", userActive);
  }
  if (isTheme(theme)) window.localStorage.setItem(LOCAL_STORAGE_KEYS.theme, theme);
  if (listAccountOfAllEmail)
    window.localStorage.setItem(LOCAL_STORAGE_KEYS.listAccountOfAllEmail, listAccountOfAllEmail);
  if (messageStorage) window.localStorage.setItem(LOCAL_STORAGE_KEYS.message, messageStorage);
  if (errorStorage) window.localStorage.setItem(LOCAL_STORAGE_KEYS.error, errorStorage);
  if (ref) window.localStorage.setItem(LOCAL_STORAGE_KEYS.ref, ref);
  if (currentDay) {
    window.localStorage.setItem("currentDay", currentDay);
  }
  if (listUserIdSignin) {
    window.localStorage.setItem("listUserIdSignin", listUserIdSignin);
  }
  if (firstLogin) {
    window.localStorage.setItem("firstLogin", firstLogin);
  }
};

const _resetForgotPasswordErrors: CaseReducer<TAuthState> = (state) => {
  state.forgotPasswordErrors = undefined;
};

const _resetLoadingResetPassword: CaseReducer<TAuthState> = (state) => {
  state.bLoadingResetPassword = undefined;
};

const _resetPasswordTokenExpired: CaseReducer<TAuthState> = (state) => {
  state.bResetPasswordTokenExpired = undefined;
};

const _verifyEmailToken: CaseReducer<TAuthState> = (state) => {
  state.verifyEmailToken = undefined;
};

const _setEmail: CaseReducer<TAuthState, PayloadAction<string | undefined>> = (state, action) => {
  state.email = action.payload;
};

const _setDefaultValue: CaseReducer<TAuthState> = (state) => {
  state.email = "";
};

const _setGreeting: CaseReducer<TAuthState, PayloadAction<boolean>> = (state, action) => {
  state.bGreeting = action.payload;
};

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    startLogout: _startLogout,
    setPreviousRoute: _setPreviousRoute,
    clearPreviousRoute: _clearPreviousRoute,
    setGreeting: _setGreeting,
    setToken: _setToken,
    setEmail: _setEmail,
    setDefaultValue: _setDefaultValue,
    logout: _logout,
    setProfile: _setProfile,
    resetLoginErrors: _resetLoginErrors,
    resetForgotPasswordErrors: _resetForgotPasswordErrors,
    resetLoadingResetPassword: _resetLoadingResetPassword,
    resetPasswordTokenExpired: _resetPasswordTokenExpired,
    verifyEmailToken: _verifyEmailToken,
    // setUserSocialId: _setUserSocialId,
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.register.matchFulfilled, (state) => {
      state.bGreeting = true;
    });
    builder.addMatcher(authApi.endpoints.login.matchPending, (state) => {
      state.bLogging = "pending";
      state.loginError = undefined;
    });
    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
      state.bLogging = "fulfilled";
      window && window.localStorage.setItem(LOCAL_STORAGE_KEYS.isAuth, "true");
    });
    builder.addMatcher(authApi.endpoints.updateEmailBySocial.matchFulfilled, (state, action) => {
      state.bLogging = "fulfilled";
      window && window.localStorage.setItem(LOCAL_STORAGE_KEYS.isAuth, "true");
    });
    builder.addMatcher(authApi.endpoints.login.matchRejected, (state) => {
      state.bLogging = "rejected";
      state.isAuth = undefined;
    });
    builder.addMatcher(authApi.endpoints.updateEmailBySocial.matchRejected, (state) => {
      state.bLogging = "rejected";
      state.isAuth = undefined;
    });
    builder.addMatcher(authApi.endpoints.forgotPassword.matchFulfilled, (state) => {
      state.bLoadingForgotPassword = "fulfilled";
    });
    builder.addMatcher(authApi.endpoints.forgotPassword.matchRejected, (state, action) => {
      state.bLoadingForgotPassword = "rejected";
      const message = (action.payload as ForgotPasswordErrors)?.message;
      const conflict = (action.payload as ForgotPasswordErrors)?.conflict;
      state.isAuth = undefined;
      state.forgotPasswordErrors = { message, conflict };
    });
    builder.addMatcher(authApi.endpoints.forgotPassword.matchPending, (state) => {
      state.bLoadingForgotPassword = "pending";
      state.forgotPasswordErrors = undefined;
    });

    builder.addMatcher(authApi.endpoints.resetPassword.matchFulfilled, (state) => {
      state.bLoadingResetPassword = "fulfilled";
    });
    builder.addMatcher(authApi.endpoints.resetPassword.matchRejected, (state) => {
      state.bLoadingResetPassword = "rejected";
    });
    builder.addMatcher(authApi.endpoints.resetPassword.matchPending, (state) => {
      state.bLoadingResetPassword = "pending";
    });

    builder.addMatcher(authApi.endpoints.checkToken.matchFulfilled, (state) => {
      state.bResetPasswordTokenExpired = false;
    });
    builder.addMatcher(authApi.endpoints.checkToken.matchRejected, (state) => {
      state.bResetPasswordTokenExpired = true;
    });

    builder.addMatcher(userApi.endpoints.getUserPermission.matchFulfilled, (state, action) => {
      state.authPermission = action.payload.data;
    });
  },
});

export const authActions = authSlice.actions;
export default authSlice.reducer;
