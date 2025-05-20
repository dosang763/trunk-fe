import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import BigNumber from "bignumber.js";
import { TBadge, TMarketFee } from "../../classes/Marketplace";
import marketplaceApi from "../../services/query/endpoints/marketplace";

export type TDirection = "DESC" | "ASC";
export type TItemType = "character" | "equipment" | "badge";
type TFieldName = "keyword" | "item" | "direction";

export type TMarketplaceState = {
  filter: {
    keyword: string;
    item: TItemType;
    direction: TDirection;
  };
  results: Array<TBadge>;
  total: number;
  totalPage: number;
  searchKey: string;
  suggestList: Array<number | string>;
  marketFee: TMarketFee;
};

const initialState: TMarketplaceState = {
  filter: {
    keyword: "",
    item: "character",
    direction: "ASC",
  },
  results: [],
  total: 0,
  totalPage: 0,
  searchKey: "",
  suggestList: [],
  marketFee: {
    marketFee: 0,
    creatorFee: 0,
  },
};

const _handleOnChangeFilter: CaseReducer<
  TMarketplaceState,
  PayloadAction<{ value: string; fieldName: TFieldName }>
> = (state, action) => {
  if (action.payload.fieldName === "item") {
    state.filter.keyword = "";
    state.filter.direction = "ASC";
    state.searchKey = "";
  }
  state.filter[action.payload.fieldName] = action.payload.value as never;
};

const _setTotalItems: CaseReducer<TMarketplaceState, PayloadAction<number>> = (state, action) => {
  state.total = action.payload;
};

const _setSearchKey: CaseReducer<TMarketplaceState, PayloadAction<string>> = (state, action) => {
  state.searchKey = action.payload;
};

const _resetFilter: CaseReducer<TMarketplaceState, PayloadAction> = (state) => {
  state.filter = { ...initialState.filter };
  state.searchKey = "";
};

const marketplaceSlice = createSlice({
  name: "marketplace",
  initialState,
  reducers: {
    handleOnChangeFilter: _handleOnChangeFilter,
    setTotalItems: _setTotalItems,
    setSearchKey: _setSearchKey,
    resetFilter: _resetFilter,
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      marketplaceApi.endpoints.getSuggestSearchKey.matchFulfilled,
      (state, action) => {
        const data = action.payload.data ? action.payload.data : [];
        state.suggestList = [...data];
      },
    );
    builder.addMatcher(marketplaceApi.endpoints.getFee.matchFulfilled, (state, action) => {
      state.marketFee = {
        ...action.payload.data,
        marketFee: new BigNumber(action.payload.data.marketFee).div(100).toFixed(),
        creatorFee: new BigNumber(action.payload.data.creatorFee).div(100).toFixed(),
      };
    });
  },
});

export const marketplaceActions = marketplaceSlice.actions;

export default marketplaceSlice.reducer;
