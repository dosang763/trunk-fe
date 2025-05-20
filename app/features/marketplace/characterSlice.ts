import { CaseReducer, createSlice } from "@reduxjs/toolkit";
import { TActionStage } from "../../classes/API";
import { TActiveCharacterDetail, TSlotStatus } from "../../classes/Character";
import { TCharacter } from "../../classes/Marketplace";
import { TNftCharacter, TNftMaxLevel } from "../../classes/nft";
import characterApi from "../../services/query/endpoints/character";
import marketplaceApi from "../../services/query/endpoints/marketplace";
import nftsApi from "../../services/query/endpoints/nfts";

export type TCharacterAttribute = {
  focus: number;
  memory: number;
  luck: number;
  endurance: number;
};

type TCharacterState = {
  limit: number;
  page: number;
  data: Array<TCharacter>;
  total: number;
  totalPage: number;
  characterDetail: TNftCharacter;
  upgradePoint: number;
  levelInformation: TNftMaxLevel;
  characterSlotStatus: TSlotStatus;
  mintCharacter?: TActiveCharacterDetail;
  bLevelUp?: TActionStage;
  bGetCharacter?: TActionStage;
};

const initialState: TCharacterState = {
  limit: 20,
  page: 1,
  data: [],
  total: 0,
  totalPage: 0,
  characterDetail: {},
  upgradePoint: 0,
  levelInformation: {
    maxLevel: 0,
    levels: [],
  },
  characterSlotStatus: {
    unlock_hat_slot: false,
    unlock_glass_slot: false,
    unlock_medicine_slot: false,
    unlock_ring_slot: false,
  },
};

const _handleIncrementPage: CaseReducer<TCharacterState> = (state) => {
  state.page = state.page + 1;
};

const _setDefaultState: CaseReducer<TCharacterState> = (state) => {
  state.limit = 20;
  state.page = 1;
  state.data = [];
  state.total = 0;
  state.totalPage = 0;
};

const _setDefaultCharacterDetail: CaseReducer<TCharacterState> = (state) => {
  state.characterDetail = {};
};

const characterSlice = createSlice({
  name: "character",
  initialState,
  reducers: {
    handleIncrementPage: _handleIncrementPage,
    setDefaultState: _setDefaultState,
    setDefaultCharacterDetail: _setDefaultCharacterDetail,
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(marketplaceApi.endpoints.getCharacter.matchPending, (state) => {
        state.bGetCharacter = "pending";
      })
      .addMatcher(marketplaceApi.endpoints.getCharacter.matchRejected, (state) => {
        state.bGetCharacter = "rejected";
      })
      .addMatcher(marketplaceApi.endpoints.getCharacter.matchFulfilled, (state, action) => {
        state.data = [...state.data, ...action.payload.data];
        state.total = action.payload.total;
        state.totalPage = action.payload.totalPage;
        state.bGetCharacter = "fulfilled";
      })
      .addMatcher(nftsApi.endpoints.getOneCharacter.matchFulfilled, (state, action) => {
        state.characterDetail = action.payload.data;
      })
      .addMatcher(
        characterApi.endpoints.getAvailableUpgradePoint.matchFulfilled,
        (state, action) => {
          state.upgradePoint = action.payload.data.availablePoint;
        },
      )
      .addMatcher(characterApi.endpoints.getCharacterMaxLevel.matchFulfilled, (state, action) => {
        state.levelInformation = action.payload.data;
      })
      .addMatcher(characterApi.endpoints.getCharacterSlotStatus.matchFulfilled, (state, action) => {
        state.characterSlotStatus = action.payload.data;
      })
      .addMatcher(characterApi.endpoints.getCharacterMintable.matchFulfilled, (state, action) => {
        state.mintCharacter = action.payload.data;
      })
      .addMatcher(characterApi.endpoints.setCharacterLevelUp.matchPending, (state) => {
        state.bLevelUp = "pending";
      })
      .addMatcher(characterApi.endpoints.setCharacterLevelUp.matchFulfilled, (state) => {
        state.bLevelUp = "fulfilled";
      })
      .addMatcher(characterApi.endpoints.setCharacterLevelUp.matchRejected, (state) => {
        state.bLevelUp = "rejected";
      });
  },
});

export const characterActions = characterSlice.actions;

export default characterSlice.reducer;
