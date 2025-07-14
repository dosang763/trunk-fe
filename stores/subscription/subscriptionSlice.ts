import { CaseReducer, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import {
  IHistorySubscription,
  ISubscriptionPlan,
} from "@/services/subscription/SubscriptionService.type";
import { SubscriptionService } from "@/services/subscription/SubscriptionService";
import { TRequestPage } from "@/services/type";

export type TSubscriptionState = {
  subscriptionPlans: ISubscriptionPlan[];
  historySubscriptions: IHistorySubscription[];
};

const initialState: TSubscriptionState = {
  subscriptionPlans: [],
  historySubscriptions: [],
};

const _resetSubscriptionPlans: CaseReducer<TSubscriptionState> = (state) => {
  state.subscriptionPlans = [];
};

const getAllSubscriptionByCurrency = createAsyncThunk(
  "subscription/getAllSubscriptionByCurrency",
  async (currency: string, { rejectWithValue }) => {
    try {
      const response = await SubscriptionService.getAllSubscriptionByCurrency(
        currency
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
const getHistorySubscription = createAsyncThunk(
  "subscription/getHistorySubscription",
  async (params: TRequestPage, { rejectWithValue }) => {
    try {
      const response = await SubscriptionService.getPaymentHistory(params);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const subscriptionSlice = createSlice({
  name: "subscriptionSlice",
  initialState,
  reducers: {
    resetSubscriptionPlans: _resetSubscriptionPlans,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllSubscriptionByCurrency.pending, () => {})
      .addCase(getAllSubscriptionByCurrency.fulfilled, (state, action) => {
        state.subscriptionPlans = action.payload;
      })
      .addCase(getAllSubscriptionByCurrency.rejected, () => {});
    builder
      .addCase(getHistorySubscription.pending, () => {})
      .addCase(getHistorySubscription.fulfilled, (state, action) => {
        state.historySubscriptions = action.payload.data;
      })
      .addCase(getHistorySubscription.rejected, () => {});
  },
});

const { reducer, actions } = subscriptionSlice;

export const subscriptionActions = actions;
export const subscriptionAsyncActions = {
  getAllSubscriptionByCurrency,
  getHistorySubscription,
};

export default reducer;
