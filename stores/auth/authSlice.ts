import { AuthService } from "@/services/auth/AuthService";
import {
  IProfile,
  IReqLogin,
  IReqResetPassword,
  IReqUpdateProfile,
  IReqUserProfile,
  IUser,
} from "@/services/auth/AuthService.type";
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

export type TAuthState = {
  token?: string;
  refreshToken?: string;
  isAuth?: boolean;
  user?: IUser;
  profile?: IProfile;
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
};

const _setToken: CaseReducer<TAuthState, PayloadAction<string | undefined>> = (
  state,
  action
) => {
  state.token = action.payload;
};

const _setRefreshToken: CaseReducer<
  TAuthState,
  PayloadAction<string | undefined>
> = (state, action) => {
  state.refreshToken = action.payload;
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

const _logout: CaseReducer<TAuthState> = (state) => {
  state.token = undefined;
  state.isAuth = false;
  state.user = undefined;
  state.refreshToken = undefined;
  state.profile = undefined;
  refreshTokenStorage.set(undefined);
  accessTokenStorage.set(undefined);
  deleteCookieToServer(KEY_STORAGE.SESSION);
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
      return { access_token, refresh_token };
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
  async (options: IReqLogin, { rejectWithValue }) => {
    try {
      const response = await AuthService.register(options);
      return response.data;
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

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    setToken: _setToken,
    setRefreshToken: _setRefreshToken,
    // setPreviousRoute: _setPreviousRoute,
    // clearPreviousRoute: _clearPreviousRoute,
    logout: _logout,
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
      .addCase(login.pending, () => {
        // state.bLogging = "pending";
        // state.loginError = undefined;
      })
      .addCase(login.fulfilled, (state, action) => {
        const { access_token, refresh_token } = action.payload || {};
        state.token = access_token;
        state.refreshToken = refresh_token;
        state.isAuth = !!access_token;
        // if (state.user) {
        //   state.user.username = action.payload.username;
        // }
        // window &&
        //   window.localStorage.setItem(
        //     LOCAL_STORAGE_KEYS.accessToken,
        //     accessToken || ""
        //   );
        // window &&
        //   window.localStorage.setItem(
        //     LOCAL_STORAGE_KEYS.refreshToken,
        //     refreshToken || ""
        //   );
      })
      .addCase(login.rejected, (state) => {
        // state.bLogging = "rejected";
        // const message = (action.payload as Error)?.message;
        // state.loginErrorMessage = message;

        // switch (type) {
        //   case "auth/validate/username/exist":
        //     {
        //       state.loginError = {
        //         username: message[0],
        //       };
        //     }
        //     break;
        //   case "auth/validate/password/incorrect":
        //     state.loginError = {
        //       password: message[0],
        //     };
        // }

        state.token = undefined;
        state.refreshToken = undefined;
        // state.loginError = {
        //     username,
        //     password,
        // };
      });
    builder
      .addCase(register.pending, () => {})
      .addCase(register.fulfilled, () => {
        // state.user = action.payload;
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
      })
      .addCase(getProfile.rejected, (state) => {
        state.profile = undefined;
      });

    // builder.addCase(forgotPassword.pending, (state) => {
    //   state.bLoadingForgotPassword = "pending";
    //   state.forgotPasswordErrors = undefined;
    // });
    // builder.addCase(forgotPassword.fulfilled, (state) => {
    //   state.bLoadingForgotPassword = "fulfilled";
    // });
    // builder.addCase(forgotPassword.rejected, (state, action) => {
    //   state.bLoadingForgotPassword = "rejected";
    //   const message = (action.payload as ForgotPasswordErrors)?.message;
    //   const conflict = (action.payload as ForgotPasswordErrors)?.conflict;
    //   state.token = undefined;
    //   state.refreshToken = undefined;
    //   state.forgotPasswordErrors = { message, conflict };
    // });

    // builder.addCase(resetPassword.pending, (state) => {
    //   state.bLoadingResetPassword = "pending";
    // });
    // builder.addCase(resetPassword.fulfilled, (state) => {
    //   state.bLoadingResetPassword = "fulfilled";
    // });
    // builder.addCase(resetPassword.rejected, (state) => {
    //   state.bLoadingResetPassword = "rejected";
    // });

    // builder.addCase(setPassword.pending, (state) => {
    //   state.bLoadingSetPassword = "pending";
    // });
    // builder.addCase(setPassword.fulfilled, (state) => {
    //   state.bLoadingSetPassword = "fulfilled";
    // });
    // builder.addCase(setPassword.rejected, (state) => {
    //   state.bLoadingSetPassword = "rejected";
    // });

    // builder.addCase(fetchResetPasswordToken.fulfilled, (state) => {
    //   state.bResetPasswordTokenExpired = false;
    // });
    // builder.addCase(fetchResetPasswordToken.rejected, (state) => {
    //   state.bResetPasswordTokenExpired = true;
    // });
    // builder.addCase(fetchSetPasswordToken.fulfilled, (state) => {
    //   state.bSetPasswordTokenExpired = false;
    // });
    // builder.addCase(fetchSetPasswordToken.rejected, (state) => {
    //   state.bSetPasswordTokenExpired = true;
    // });
    // builder
    //   .addCase(refreshToken.fulfilled, (state, action) => {
    //     state.bLoadingRefreshToken = "fulfilled";
    //     const accessToken = action.payload.data.access_token;
    //     const refreshToken = action.payload.data.refresh_token;
    //     state.token = accessToken;
    //     state.refreshToken = refreshToken;
    //     window && window.localStorage.setItem(LOCAL_STORAGE_KEYS.accessToken, accessToken || "");
    //     window && window.localStorage.setItem(LOCAL_STORAGE_KEYS.refreshToken, refreshToken || "");
    //     window.localStorage.removeItem(LOCAL_STORAGE_KEYS.expired);
    //     state.bAccessTokenExpired = false;
    //     state.bAdminAct = false;
    //     state.bFiveMinutesLeft = false;
    //   })
    //   .addCase(refreshToken.pending, (state) => {
    //     state.bLoadingRefreshToken = "pending";
    //   })
    //   .addCase(refreshToken.rejected, (state) => {
    //     state.bLoadingRefreshToken = "rejected";
    //     state.token = undefined;
    //     state.refreshToken = undefined;
    //     window.localStorage.removeItem(LOCAL_STORAGE_KEYS.expired);
    //     state.bAccessTokenExpired = false;
    //     state.bAdminAct = false;
    //     state.bFiveMinutesLeft = false;
    //   });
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
  updateProfile,
  // forgotPassword,
  // resetPassword,
  // setPassword,
  // fetchResetPasswordToken,
  // fetchSetPasswordToken,
  // refreshToken,
};

export default reducer;
