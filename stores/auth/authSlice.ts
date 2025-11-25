import { KEY_STORAGE } from "@/constants/const";
import axiosInstance from "@/services/AxiosSetup";
import { deleteCookieToClient, setCookieToClient } from "@/stores/actions";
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
} from "@/stores/auth/AuthService.type";
import {
  CaseReducer,
  PayloadAction,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { accessTokenStorage, refreshTokenStorage } from "../storageManager";

export const SAFE_MODE_KEY = "x-safe-mode";

export enum SAFE_MODE_VALUE {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export enum EUserLoginMethod {
  NORMAL = "normal",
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
  safeMode: SAFE_MODE_VALUE;
  activeVip: boolean;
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
  safeMode:
    typeof window !== "undefined" &&
    localStorage.getItem(SAFE_MODE_KEY) === SAFE_MODE_VALUE.INACTIVE
      ? SAFE_MODE_VALUE.INACTIVE
      : SAFE_MODE_VALUE.ACTIVE,
  activeVip: false,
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

const _logout: CaseReducer<
  TAuthState,
  PayloadAction<Partial<LoginInfo> | undefined>
> = (state, action) => {
  refreshTokenStorage.set(undefined);
  accessTokenStorage.set(undefined);
  deleteCookieToClient(KEY_STORAGE.SESSION);
  localStorage.removeItem(KEY_STORAGE.SOCIAL);
  // Reset safe mode to active (safe mode) on logout
  localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
  return {
    ...initialState,
    isAuth: false,
    safeMode: SAFE_MODE_VALUE.ACTIVE,
    loginInfo: {
      method: state.loginInfo?.method || EUserLoginMethod.NORMAL,
      email: state.loginInfo?.email || "",
      showSignBackInModal: action.payload?.showSignBackInModal || false,
      id: state.loginInfo?.id,
    },
  };
};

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
      setCookieToClient(KEY_STORAGE.SESSION, access_token);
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
        setCookieToClient(KEY_STORAGE.SESSION, access_token);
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

const initializeAuth = createAsyncThunk(
  "auth/initializeAuth",
  async (_, { dispatch }) => {
    try {
      // Get tokens from storage
      const accessToken = accessTokenStorage.get();
      const refreshToken = refreshTokenStorage.get();

      if (accessToken && refreshToken) {
        // Set tokens to axios instance
        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${accessToken}`;
        setCookieToClient(KEY_STORAGE.SESSION, accessToken);

        // Set tokens to Redux state
        dispatch(authActions.setToken(accessToken));
        dispatch(authActions.setRefreshToken(refreshToken));

        // Try to get profile to validate token
        const profileResult = await dispatch(getProfile());

        return {
          accessToken,
          refreshToken,
          profileSuccess: profileResult.type.endsWith("/fulfilled"),
        };
      }

      return null;
    } catch (error) {
      console.error("Initialize auth error:", error);
      // Clear invalid tokens
      accessTokenStorage.set(undefined);
      refreshTokenStorage.set(undefined);
      return null;
    }
  }
);
const _setSafeMode: CaseReducer<TAuthState, PayloadAction<SAFE_MODE_VALUE>> = (
  state,
  action
) => {
  state.safeMode = action.payload;
  if (typeof window !== "undefined") {
    localStorage.setItem(SAFE_MODE_KEY, action.payload);
  }
};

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
    setSafeMode: _setSafeMode,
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
        state.isAuth = true; // Set isAuth to true when login is successful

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
        state.isAuth = false;
      });

    builder
      .addCase(register.pending, () => {})
      .addCase(register.fulfilled, (state, action) => {
        const { access_token, refresh_token, email } = action.payload || {};
        if (access_token && refresh_token) {
          state.token = access_token;
          state.refreshToken = refresh_token;
          state.isAuth = true; // Set isAuth to true when register is successful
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
        state.isAuth = false;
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
        state.isAuth = true;
        state.activeVip = action.payload.activeVip;
      })
      .addCase(getProfile.rejected, (state) => {
        state.profile = undefined;
        state.subscriptions = [];
        state.isActiveMyPlan = false;
        state.token = undefined;
        state.isAuth = false;
        state.activeVip = false;
      });
    builder
      .addCase(getProfileWithLang.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.subscriptions = action.payload.subscriptions;
        state.isActiveMyPlan = !!action.payload.myPlan;
        state.activeVip = action.payload.activeVip;
      })
      .addCase(getProfileWithLang.rejected, (state) => {
        state.profile = undefined;
        state.isActiveMyPlan = false;
        state.subscriptions = [];
        state.activeVip = false;
      });
    // Add logout async thunk handlers
    builder
      .addCase(logout.pending, () => {})
      .addCase(logout.fulfilled, (state, action) => {
        // Clear tokens and reset state after successful API call
        refreshTokenStorage.set(undefined);
        accessTokenStorage.set(undefined);
        deleteCookieToClient(KEY_STORAGE.SESSION);
        localStorage.removeItem(KEY_STORAGE.SOCIAL);
        // Reset safe mode to active (safe mode) on logout
        localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
        return {
          ...initialState,
          isAuth: false,
          safeMode: SAFE_MODE_VALUE.ACTIVE,
          activeVip: false,
          loginInfo: {
            method: state.loginInfo?.method,
            email: state.loginInfo?.email,
            showSignBackInModal: action.payload?.showSignBackInModal || false,
            id: state.loginInfo?.id,
          },
        };
      })
      .addCase(logout.rejected, (state, action) => {
        // Even if API logout fails, we should clear tokens locally for security
        // The user should be logged out on client side regardless of API response
        refreshTokenStorage.set(undefined);
        accessTokenStorage.set(undefined);
        deleteCookieToClient(KEY_STORAGE.SESSION);
        localStorage.removeItem(KEY_STORAGE.SOCIAL);
        // Reset safe mode to active (safe mode) on logout
        localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
        return {
          ...initialState,
          isAuth: false,
          activeVip: false,
          safeMode: SAFE_MODE_VALUE.ACTIVE,
          loginInfo: {
            method: state.loginInfo?.method,
            email: state.loginInfo?.email,
            showSignBackInModal: false, // Don't show sign back modal on failed logout
            id: state.loginInfo?.id,
          },
        };
      });
    // Add initializeAuth async thunk handlers
    builder
      .addCase(initializeAuth.pending, () => {})
      .addCase(initializeAuth.fulfilled, (state, action) => {
        // initializeAuth handles token setting internally
        // No additional state changes needed here
      })
      .addCase(initializeAuth.rejected, (state) => {
        // Clear auth state if initialization fails
        state.token = undefined;
        state.refreshToken = undefined;
        state.isAuth = false;
        state.activeVip = false;
        state.profile = undefined;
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
  initializeAuth,
  // forgotPassword,
  // resetPassword,
  // setPassword,
  // fetchResetPasswordToken,
  // fetchSetPasswordToken,
  // refreshToken,
};

export default reducer;
