import { createSlice, CaseReducer } from "@reduxjs/toolkit";
import marketplaceApi from "../../services/query/endpoints/marketplace";
import { TEquipment } from "../../classes/Marketplace";
import { TNftEquipment } from "../../classes/nft";
import nftsApi from "../../services/query/endpoints/nfts";
import equipmentApi from "../../services/query/endpoints/equipment";
import { TUserEquipmentReturns } from "../../classes/Equipment";

type TEquipmentState = {
  limit: number;
  page: number;
  data: Array<TEquipment>;
  total: number;
  totalPage: number;
  equipmentDetail: TNftEquipment;
  similarEquipments: Array<TEquipment>;
  userEquipment: TUserEquipmentReturns;
};

const initialState: TEquipmentState = {
  limit: 20,
  page: 1,
  data: [],
  total: 0,
  totalPage: 0,
  equipmentDetail: {},
  similarEquipments: [],
  userEquipment: {
    limit: 6,
    page: 1,
    total: 0,
    totalPage: 0,
    data: [],
  },
};

const _handleIncrementPage: CaseReducer<TEquipmentState> = (state) => {
  state.page = state.page + 1;
};

const _setDefaultState: CaseReducer<TEquipmentState> = (state) => {
  state.limit = 20;
  state.page = 1;
  state.data = [];
  state.total = 0;
  state.totalPage = 0;
};

const _setDefaultEquipmentDetail: CaseReducer<TEquipmentState> = (state) => {
  state.equipmentDetail = {};
};

const _setDefaultUserEquipment: CaseReducer<TEquipmentState> = (state) => {
  state.userEquipment = {
    limit: 6,
    page: 1,
    total: 0,
    totalPage: 0,
    data: [],
  };
};

const _handleNextUserEquipments: CaseReducer<TEquipmentState> = (state) => {
  if (state.userEquipment.page < state.userEquipment.totalPage) {
    state.userEquipment.page = state.userEquipment.page + 1;
  }
};

const _handlePrevUserEquipments: CaseReducer<TEquipmentState> = (state) => {
  if (state.userEquipment.page > 1) {
    state.userEquipment.page = state.userEquipment.page - 1;
  }
};

const equipmentSlice = createSlice({
  name: "equipment",
  initialState,
  reducers: {
    handleIncrementPage: _handleIncrementPage,
    setDefaultState: _setDefaultState,
    setDefaultEquipmentDetail: _setDefaultEquipmentDetail,
    handleNextUserEquipments: _handleNextUserEquipments,
    handlePrevUserEquipments: _handlePrevUserEquipments,
    setDefaultUserEquipment: _setDefaultUserEquipment,
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(marketplaceApi.endpoints.getEquipment.matchFulfilled, (state, action) => {
        state.data = [...state.data, ...action.payload.data];
        state.total = action.payload.total;
        state.totalPage = action.payload.totalPage;
      })
      .addMatcher(nftsApi.endpoints.getOneEquipment.matchFulfilled, (state, action) => {
        state.equipmentDetail = action.payload.data;
      })
      .addMatcher(nftsApi.endpoints.getSimilarEquipment.matchFulfilled, (state, action) => {
        state.similarEquipments = action.payload.data;
      })
      .addMatcher(equipmentApi.endpoints.getUserEquipment.matchFulfilled, (state, action) => {
        state.userEquipment.data = [...state.userEquipment.data, ...action.payload.data];
        state.userEquipment.totalPage = action.payload.totalPage;
      });
  },
});

export const equipmentActions = equipmentSlice.actions;

export default equipmentSlice.reducer;
