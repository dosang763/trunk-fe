import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  TBadgeCollectionType,
  TCollectionCharacters,
  TCollectionQuery,
  TCollectionType,
  TStatusInUseType,
} from "../../classes/User";
import badgeApi from "../../services/query/endpoints/badge";
import characterApi from "../../services/query/endpoints/character";
import equipmentApi from "../../services/query/endpoints/equipment";
import giftBoxApi from "../../services/query/endpoints/giftBox";

export type TWalletTabSelected = "balance" | "transferNfts" | "transferTokens" | "history";

export type TProfileState = {
  total: number;
  totalPage: number;
  collectionList: TCollectionCharacters[];
  filters: {
    keyword?: string;
    page?: number;
    limit?: number;
    type?: TCollectionType;
    statusInUse: TStatusInUseType;
    badgeType: TBadgeCollectionType;
  };
};

const initialState: TProfileState = {
  total: 0,
  totalPage: 0,
  filters: {
    limit: 20,
    page: 1,
    type: "characters",
    keyword: "",
    statusInUse: "None",
    badgeType: "all",
  },
  collectionList: [],
};

const _resetCollectionState: CaseReducer<TProfileState, PayloadAction> = (state) => {
  state.total = initialState.total;
  state.totalPage = initialState.totalPage;
  state.collectionList = [];
};

const _resetFilterCollectionState: CaseReducer<TProfileState, PayloadAction> = (state) => {
  state.filters = {
    ...initialState.filters,
  };
};

const _setCollectionFilters: CaseReducer<TProfileState, PayloadAction<TCollectionQuery>> = (
  state,
  action,
) => {
  state.filters = { ...state.filters, ...action.payload };
};

const _setCollectionState: CaseReducer<
  TProfileState,
  PayloadAction<{ total?: number; collectionList?: TCollectionCharacters[] }>
> = (state, action) => {
  state.total = action.payload.total || state.total;
  state.collectionList = action.payload.collectionList || state.collectionList;
};

const collectionSlice = createSlice({
  name: "collectionSlice",
  initialState,
  reducers: {
    setCollectionFilters: _setCollectionFilters,
    setCollectionState: _setCollectionState,
    resetCollectionState: _resetCollectionState,
    resetFilterCollectionState: _resetFilterCollectionState,
  },
  extraReducers: (builder) => {
    //My Collection
    builder.addMatcher(
      characterApi.endpoints.getCharacterCollection.matchFulfilled,
      (state, action) => {
        const characterList = action.payload.data.map((item) => {
          const newItem = {
            character: {
              ...item,
            },
            ...item.nft,
          };
          delete newItem.character.nft;

          return newItem;
        });

        state.collectionList = [
          ...state.collectionList,
          ...(characterList as unknown as TCollectionCharacters[]),
        ];

        state.total = action.payload.total;
        state.totalPage = action.payload.totalPage;
      },
    );
    builder.addMatcher(badgeApi.endpoints.getBadgeCollection.matchFulfilled, (state, action) => {
      state.collectionList = [...state.collectionList, ...action.payload.data];
      state.total = action.payload.total;
      state.totalPage = action.payload.totalPage;
    });
    builder.addMatcher(
      equipmentApi.endpoints.getEquipmentCollection.matchFulfilled,
      (state, action) => {
        const equipmentList = action.payload.data.map((item) => {
          const newItem = {
            equipment: {
              ...item,
            },
            ...item.nft,
          };
          delete newItem.equipment.nft;

          return newItem;
        });
        state.collectionList = [
          ...state.collectionList,
          ...(equipmentList as unknown as TCollectionCharacters[]),
        ];
        state.total = action.payload.total;
        state.totalPage = action.payload.totalPage;
      },
    );
    builder.addMatcher(giftBoxApi.endpoints.getGiftBoxList.matchFulfilled, (state, action) => {
      const dataGiftBox = [...action.payload.data, ...Array(4)].map((item) => {
        if (item) {
          return {
            giftBox: {
              ...item,
              status:
                item.finishUnlockAt && item.finishUnlockAt - Date.now() <= 0
                  ? "unlocked"
                  : item.status,
            },
          };
        }
        return {
          giftBox: undefined,
        };
      });
      state.collectionList = [...(dataGiftBox as TCollectionCharacters[])].slice(0, 4);
    });
  },
});

export const collectionActions = collectionSlice.actions;
export const collectionAsyncActions = {};

export default collectionSlice.reducer;
