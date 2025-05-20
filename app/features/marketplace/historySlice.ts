import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TOfferRecord, TTradingRecord } from "../../classes/History";
import offersApi from "../../services/query/endpoints/offers";
import tradingApi from "../../services/query/endpoints/trading";

type THistoryState = {
  offerList: TOfferRecord[];
  tradingList: TTradingRecord[];
};

const initialState: THistoryState = {
  offerList: [],
  tradingList: [],
};

const _setDefaultTableData: CaseReducer<THistoryState, PayloadAction> = (state) => {
  state.offerList = [];
  state.tradingList = [];
};

const historySlice = createSlice({
  name: "history",
  initialState,
  reducers: {
    setDefaultTableData: _setDefaultTableData,
  },
  extraReducers: (builder) => {
    builder.addMatcher(offersApi.endpoints.getOffers.matchFulfilled, (state, action) => {
      state.offerList = action.payload.data[0];
    });
    builder.addMatcher(tradingApi.endpoints.getTradingList.matchFulfilled, (state, action) => {
      state.tradingList = action.payload.data;
    });
  },
});

export const historyActions = historySlice.actions;

export default historySlice.reducer;
