import { AuthService } from "@/stores/auth/AuthService";
import {
  IProfile,
  IReqLogin,
  IReqRegister,
  IReqResetPassword,
  IReqUpdateProfile,
  IReqUserProfile,
  ISubscriptionProfile,
  IUser,
  IReqLogout,
} from "@/stores/auth/AuthService.type";
import axiosInstance from "@/services/AxiosSetup";
import {
  CaseReducer,
  PayloadAction,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { deleteCookieToServer, setCookieToServer } from "../actions";
import { KEY_STORAGE } from "@/constants/const";
import { accessTokenStorage, refreshTokenStorage } from "../storageManager";

// Constants for localStorage keys
const SAFE_MODE_KEY = "x-safe-mode";

// type Error = {
//   type: string;
//   message: string;
// };

// export type TLoginError = {
//   username?: string;
//   password?: string;
//   type?: string;
// };

// type ForgotPasswordErrors = {
//   message?: string;
//   conflict?: string;
// };

// type ForgotPasswordPayload = {
//   email: string;
//   callback?: () => void;
// };

export enum EUserLoginMethod {
  NORMAL = "email",
  GOOGLE = "google",
  FACEBOOK = "facebook",
  TWITTER = "twitter",
  LINE = "line",
  YAHOO = "yahoo",
  APPLE = "apple",
}

export type LoginInfo = {
  method: EUserLoginMethod;
  email: string;
  showSignBackInModal: boolean;
  id: number;
};

export type TAuthState = {
  token?: string;
  refreshToken?: string;
  isAuth?: boolean;
  user?: IUser;
  profile?: IProfile;
  subscriptions: ISubscriptionProfile[];
  isActiveMyPlan: boolean;
  loginInfo: LoginInfo;
  social?: string;
  isPayingSubscription?: boolean;
  // loginError?: TLoginError;
  // loginErrorMessage?: string;
  // previousRoute?: TRoute;
};

const initialState: TAuthState = {
  isAuth: false,
  token: undefined,
  refreshToken: undefined,
  user: undefined,
  profile: undefined,
  subscriptions: [],
  isActiveMyPlan: false,
  loginInfo: {
    method: EUserLoginMethod.NORMAL,
    email: "",
    showSignBackInModal: false,
    id: 0,
  },
  social: undefined,
  isPayingSubscription: false,
};

const _setToken: CaseReducer<TAuthState, PayloadAction<string | undefined>> = (
  state,
  action
) => {
  state.token = action.payload;
  state.isAuth = !!action.payload;
};
const _setRefreshToken: CaseReducer<
  TAuthState,
  PayloadAction<string | undefined>
> = (state, action) => {
  state.refreshToken = action.payload;
};
const _setLoginInfo: CaseReducer<TAuthState, PayloadAction<LoginInfo>> = (
  state,
  action
) => {
  state.loginInfo = action.payload;
};
const _setIsPayingSubcription: CaseReducer<
  TAuthState,
  PayloadAction<boolean>
> = (state, action) => {
  state.isPayingSubscription = action.payload;
};

// const _setPreviousRoute: CaseReducer<TAuthState, PayloadAction<TRoute>> = (state, action) => {
//   state.previousRoute = action.payload;
// };

// const _clearPreviousRoute: CaseReducer<TAuthState> = (state) => {
//   state.previousRoute = undefined;
// };

// const _resetForgotPasswordErrors: CaseReducer<TAuthState> = (state) => {
//   state.forgotPasswordErrors = undefined;
// };

// const _resetLoginErrors: CaseReducer<TAuthState> = (state) => {
//   state.loginError = undefined;
// };

// const _resetLoginErrorMessage: CaseReducer<TAuthState> = (state) => {
//   state.loginErrorMessage = undefined;
// };

// const _setProfile: CaseReducer<TAuthState, PayloadAction<TUser | undefined>> = (state, action) => {
//   state.user = action.payload;
// };

const _logout: CaseReducer<
  TAuthState,
  PayloadAction<Partial<LoginInfo> | undefined>
> = (state, action) => {
  refreshTokenStorage.set(undefined);
  accessTokenStorage.set(undefined);
  deleteCookieToServer(KEY_STORAGE.SESSION);
  localStorage.removeItem(KEY_STORAGE.SOCIAL);
  // Reset safe mode to active (safe mode) on logout
  localStorage.setItem(SAFE_MODE_KEY, "active");
  return {
    ...initialState,
    loginInfo: {
      method: state.loginInfo?.method || "email",
      email: state.loginInfo?.email || "",
      showSignBackInModal: action.payload?.showSignBackInModal || false,
      id: state.loginInfo?.id,
    },
  };
};

// const _resetLoadingResetPassword: CaseReducer<TAuthState> = (state) => {
//   state.bLoadingResetPassword = undefined;
// };

// const _resetPasswordTokenExprired: CaseReducer<TAuthState> = (state) => {
//   state.bResetPasswordTokenExpired = undefined;
// };

// const _setLoadingSetPassword: CaseReducer<TAuthState> = (state) => {
//   state.bLoadingSetPassword = undefined;
// };

// const _setPasswordTokenExprired: CaseReducer<TAuthState> = (state) => {
//   state.bSetPasswordTokenExpired = undefined;
// };

// const _setLoadingRefreshToken: CaseReducer<TAuthState> = (state) => {
//   state.bLoadingRefreshToken = undefined;
// };

// const _setAccessTokenExpired: CaseReducer<TAuthState, PayloadAction<boolean>> = (state, action) => {
//   window.localStorage.setItem(LOCAL_STORAGE_KEYS.expired, JSON.stringify(action.payload));
//   state.bAccessTokenExpired = action.payload;
// };

// const _checkAdminAct: CaseReducer<TAuthState, PayloadAction<boolean>> = (state, action) => {
//   state.bAdminAct = action.payload;
// };

// const _checkFiveMinutesLeft: CaseReducer<TAuthState, PayloadAction<boolean>> = (state, action) => {
//   state.bFiveMinutesLeft = action.payload;
// };

const login = createAsyncThunk(
  "auth/login",
  async (options: IReqLogin, { rejectWithValue }) => {
    try {
      const response = await AuthService.login(options);
      const { access_token, refresh_token } = response.data.data;
      axiosInstance.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${access_token}`;
      refreshTokenStorage.set(refresh_token);
      accessTokenStorage.set(access_token);
      await setCookieToServer(KEY_STORAGE.SESSION, access_token);
      return { access_token, refresh_token, email: options.email };
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const register = createAsyncThunk(
  "auth/register",
  async (options: IReqRegister, { rejectWithValue }) => {
    try {
      const response = await AuthService.register(options);
      // Some backends return the same structure as login
      // Try to extract tokens if present and persist them
      const access_token = (response as any)?.data?.data?.access_token;
      const refresh_token = (response as any)?.data?.data?.refresh_token;

      if (access_token && refresh_token) {
        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${access_token}`;
        refreshTokenStorage.set(refresh_token);
        accessTokenStorage.set(access_token);
        await setCookieToServer(KEY_STORAGE.SESSION, access_token);
      }

      return { access_token, refresh_token, email: options.email };
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const resendForgotPassword = createAsyncThunk(
  "auth/resendForgotPassword",
  async (options: IReqResetPassword, { rejectWithValue }) => {
    try {
      const response = await AuthService.resendForgotPassword(options);
      return response.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const getUserInfo = createAsyncThunk(
  "auth/getUserInfo",
  async (params: IReqUserProfile, { rejectWithValue }) => {
    try {
      const response = await AuthService.getUserInfo(params);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getProfile = createAsyncThunk(
  "auth/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await AuthService.getProfile();
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getProfileWithLang = createAsyncThunk(
  "auth/getProfileWithLang",
  async (lang: string | string[], { rejectWithValue }) => {
    try {
      const response = await AuthService.getProfile({
        headers: {
          "x-client-lang": lang,
        },
      });
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (body: IReqUpdateProfile, { rejectWithValue }) => {
    try {
      await AuthService.updateProfile(body);
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

// Add logout async thunk
const logout = createAsyncThunk(
  "auth/logout",
  async (
    payload: Partial<LoginInfo> | undefined,
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as { auth: TAuthState };
      const refreshToken = state.auth.refreshToken;

      if (!refreshToken) {
        return rejectWithValue("No refresh token available");
      }

      await AuthService.logout({ refreshToken });
      return payload;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    setToken: _setToken,
    setRefreshToken: _setRefreshToken,
    // setPreviousRoute: _setPreviousRoute,
    // clearPreviousRoute: _clearPreviousRoute,
    logout: _logout,
    setLoginInfo: _setLoginInfo,
    setIsPayingSubcription: _setIsPayingSubcription,
    // setProfile: _setProfile,
    // resetForgotPasswordErrors: _resetForgotPasswordErrors,
    // resetLoginErrors: _resetLoginErrors,
    // resetLoginErrorMessage: _resetLoginErrorMessage,
    // resetLoadingResetPassword: _resetLoadingResetPassword,
    // resetPasswordTokenExprired: _resetPasswordTokenExprired,
    // setLoadingSetPassword: _setLoadingSetPassword,
    // setPasswordTokenExprired: _setPasswordTokenExprired,
    // setLoadingRefreshToken: _setLoadingRefreshToken,
    // setAccessTokenExpired: _setAccessTokenExpired,
    // checkAdminAct: _checkAdminAct,
    // checkFiveMinutesLeft: _checkFiveMinutesLeft,
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, () => {})
      .addCase(login.fulfilled, (state, action) => {
        const { access_token, refresh_token, email } = action.payload || {};
        state.token = access_token;
        state.refreshToken = refresh_token;
        state.isAuth = !!access_token;

        state.loginInfo = {
          method: EUserLoginMethod.NORMAL,
          email,
          showSignBackInModal: false,
          id: 0,
        };
      })
      .addCase(login.rejected, (state) => {
        state.token = undefined;
        state.refreshToken = undefined;
      });

    builder
      .addCase(register.pending, () => {})
      .addCase(register.fulfilled, (state, action) => {
        const { access_token, refresh_token, email } = action.payload || {};
        if (access_token && refresh_token) {
          state.token = access_token;
          state.refreshToken = refresh_token;
          state.isAuth = !!access_token;
          state.loginInfo = {
            method: EUserLoginMethod.NORMAL,
            email,
            showSignBackInModal: false,
            id: 0,
          };
        }
      })
      .addCase(register.rejected, (state) => {
        state.user = undefined;
      });

    builder.addCase(getUserInfo.fulfilled, (state, action) => {
      state.user = action.payload;
    });
    builder.addCase(getUserInfo.rejected, (state) => {
      state.user = undefined;
    });
    builder
      .addCase(getProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.subscriptions = action.payload.subscriptions;
        state.isActiveMyPlan = !!action.payload.myPlan;
      })
      .addCase(getProfile.rejected, (state) => {
        state.profile = undefined;
      });
    builder
      .addCase(getProfileWithLang.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.subscriptions = action.payload.subscriptions;
        state.isActiveMyPlan = !!action.payload.myPlan;
      })
      .addCase(getProfileWithLang.rejected, (state) => {
        state.profile = undefined;
      });
    // Add logout async thunk handlers
    builder
      .addCase(logout.pending, () => {})
      .addCase(logout.fulfilled, (state, action) => {
        // Clear tokens and reset state after successful API call
        refreshTokenStorage.set(undefined);
        accessTokenStorage.set(undefined);
        deleteCookieToServer(KEY_STORAGE.SESSION);
        localStorage.removeItem(KEY_STORAGE.SOCIAL);
        // Reset safe mode to active (safe mode) on logout
        localStorage.setItem(SAFE_MODE_KEY, "active");
        return {
          ...initialState,
          loginInfo: {
            method: state.loginInfo?.method,
            email: state.loginInfo?.email,
            showSignBackInModal: action.payload?.showSignBackInModal || false,
            id: state.loginInfo?.id,
          },
        };
      })
      .addCase(logout.rejected, (state) => {
        // Optionally handle logout failure - could show error message
        // For now, we might still want to clear tokens locally if API fails
      });
  },
});

const { reducer, actions } = authSlice;

export const authActions = actions;
export const authAsyncActions = {
  login,
  register,
  resendForgotPassword,
  getUserInfo,
  getProfile,
  getProfileWithLang,
  updateProfile,
  logout,
  // forgotPassword,
  // resetPassword,
  // setPassword,
  // fetchResetPasswordToken,
  // fetchSetPasswordToken,
  // refreshToken,
};

export default reducer;
