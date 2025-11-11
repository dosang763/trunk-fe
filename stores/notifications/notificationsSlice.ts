import {
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import {
  INotificationSystem,
  TNotificationSystemDetailParams,
  TNotificationSystemParams,
} from "./NotificationsService.type";
import { NotificationsService } from "./NotificationsService";
import { IMetaPage } from "@/services/type";
import { AxiosRequestConfig } from "axios";

export type TNotificationsState = {
  notificationSystemList: INotificationSystem[];
  notificationSystemFilter: TNotificationSystemParams;
  notificationSystemMeta: IMetaPage | undefined;

  notificationSystemDetail: INotificationSystem | undefined;
  isNewNotification: boolean;
};

const initialState: TNotificationsState = {
  notificationSystemList: [],
  notificationSystemFilter: {
    limit: 5,
    page: 1,
  },
  notificationSystemMeta: undefined,
  notificationSystemDetail: undefined,
  isNewNotification: false,
};

const _setFilter: CaseReducer<
  TNotificationsState,
  PayloadAction<TNotificationSystemParams>
> = (state, action) => {
  state.notificationSystemFilter = action.payload;
};
const _resetNotificationSystemState: CaseReducer<TNotificationsState> = (
  state
) => {
  state.notificationSystemList = initialState.notificationSystemList;
};
const _resetNotificationSystemDetailState: CaseReducer<TNotificationsState> = (
  state
) => {
  state.notificationSystemDetail = initialState.notificationSystemDetail;
};
const getNotificationsSystemList = createAsyncThunk(
  "notifications/getNotificationsSystemList",
  async (params: TNotificationSystemParams, { rejectWithValue }) => {
    try {
      const response = await NotificationsService.getNotificationsSystemList(
        params
      );
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getNotificationsSystemDetail = createAsyncThunk(
  "notifications/getNotificationsSystemDetail",
  async (params: TNotificationSystemDetailParams, { rejectWithValue }) => {
    try {
      const response = await NotificationsService.getNotificationsSystemDetail(
        params
      );
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const getNotificationsNewFlag = createAsyncThunk(
  "notifications/getNotificationsNewFlag",
  async (config: AxiosRequestConfig | undefined, { rejectWithValue }) => {
    try {
      const response = await NotificationsService.getNotificationsNewFlag(
        config
      );
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const notificationsSlice = createSlice({
  name: "notificationsSlice",
  initialState,
  reducers: {
    setFilter: _setFilter,
    resetNotificationSystemState: _resetNotificationSystemState,
    resetNotificationSystemDetailState: _resetNotificationSystemDetailState,
    setIsNewNotification: (state, action: PayloadAction<boolean>) => {
      state.isNewNotification = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getNotificationsSystemList.pending, () => {})
      .addCase(getNotificationsSystemList.fulfilled, (state, action) => {
        state.notificationSystemList = action.payload.data;
        state.notificationSystemMeta = {
          total: action.payload.total,
          totalPages: action.payload.totalPages,
          page: action.payload.page,
          limit: action.payload.limit,
        };
      })
      .addCase(getNotificationsSystemList.rejected, () => {});
    builder
      .addCase(getNotificationsSystemDetail.fulfilled, (state, action) => {
        state.notificationSystemDetail = action.payload.data;
      })
      .addCase(getNotificationsSystemDetail.rejected, (state) => {
        state.notificationSystemDetail = undefined;
      });
    builder
      .addCase(getNotificationsNewFlag.fulfilled, (state, action) => {
        state.isNewNotification = !!action.payload?.data?.isNewNotification;
      })
      .addCase(getNotificationsNewFlag.rejected, (state) => {
        state.isNewNotification = false;
      });
  },
});

const { reducer, actions } = notificationsSlice;

export const notificationActions = actions;
export const notificationAsyncActions = {
  getNotificationsSystemList,
  getNotificationsSystemDetail,
  getNotificationsNewFlag,
};

export default reducer;
