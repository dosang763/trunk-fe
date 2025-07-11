import { CaseReducer, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { ISubscriptionPlan } from "@/services/subscription/SubscriptionService.type";
import { SubscriptionService } from "@/services/subscription/SubscriptionService";

export type TSubscriptionState = {
  subscriptionPlans: ISubscriptionPlan[];
};

const initialState: TSubscriptionState = {
  subscriptionPlans: [],
};

const _resetSubscriptionPlans: CaseReducer<TSubscriptionState> = (state) => {
  state.subscriptionPlans = [];
};

const getAllSubscriptionByCurrency = createAsyncThunk(
  "content/getAllSubscriptionByCurrency",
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
  },
});

const { reducer, actions } = subscriptionSlice;

export const subscriptionActions = actions;
export const subscriptionAsyncActions = {
  getAllSubscriptionByCurrency,
};

export default reducer;
