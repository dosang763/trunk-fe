import { createSlice, CaseReducer } from "@reduxjs/toolkit";
import marketplaceApi from "../../services/query/endpoints/marketplace";
import { TBadge } from "../../classes/Marketplace";
import { TNftBadge } from "../../classes/nft";
import nftsApi from "../../services/query/endpoints/nfts";

type TBadgeState = {
  limit: number;
  page: number;
  data: Array<TBadge>;
  total: number;
  totalPage: number;
  badgeDetail: TNftBadge;
  similarBadges: Array<TBadge>;
};

const initialState: TBadgeState = {
  limit: 20,
  page: 1,
  data: [],
  total: 0,
  totalPage: 0,
  badgeDetail: {},
  similarBadges: [],
};

const _handleIncrementPage: CaseReducer<TBadgeState> = (state) => {
  state.page = state.page + 1;
};

const _setDefaultState: CaseReducer<TBadgeState> = (state) => {
  state.limit = 20;
  state.page = 1;
  state.data = [];
  state.total = 0;
  state.totalPage = 0;
};

const _setDefaultBadgeDetail: CaseReducer<TBadgeState> = (state) => {
  state.badgeDetail = {};
};

const badgeSlice = createSlice({
  name: "badge",
  initialState,
  reducers: {
    handleIncrementPage: _handleIncrementPage,
    setDefaultState: _setDefaultState,
    setDefaultBadgeDetail: _setDefaultBadgeDetail,
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(marketplaceApi.endpoints.getBadge.matchFulfilled, (state, action) => {
        state.data = [...state.data, ...action.payload.data];
        state.total = action.payload.total;
        state.totalPage = action.payload.totalPage;
      })
      .addMatcher(nftsApi.endpoints.getOneBadge.matchFulfilled, (state, action) => {
        state.badgeDetail = action.payload.data;
      })
      .addMatcher(nftsApi.endpoints.getSimilarBadge.matchFulfilled, (state, action) => {
        state.similarBadges = action.payload.data;
      });
  },
});

export const badgeActions = badgeSlice.actions;

export default badgeSlice.reducer;
