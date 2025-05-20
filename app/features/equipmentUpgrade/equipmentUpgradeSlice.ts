import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TFeeUpgradeType } from "../../classes/Equipment";
import { TEquipment } from "../../classes/Marketplace";

import { TNftEquipment } from "../../classes/nft";
import { TCollectionCharacters, TCollectionQuery } from "../../classes/User";
import equipmentApi from "../../services/query/endpoints/equipment";
import nftsApi from "../../services/query/endpoints/nfts";

type TEquipmentUpgradeState = {
  firstEquipmentID: string | number;
  firstEquipmentItem: TNftEquipment;

  equipments: Array<TCollectionCharacters>;
  newEquipment?: Partial<TEquipment>;
  upgradeFee: TFeeUpgradeType;

  equipmentList: TCollectionCharacters[];
  filtersEquipmentList: TCollectionQuery;
};

const initialState: TEquipmentUpgradeState = {
  firstEquipmentID: "",
  firstEquipmentItem: {},

  equipments: [],
  upgradeFee: {
    upgradeCost: 0,
    costToken: "",
  },

  equipmentList: [],
  filtersEquipmentList: {
    page: 1,
    limit: 20,
    totalPage: 0,
  },
};

const _setFirstEquipmentId: CaseReducer<TEquipmentUpgradeState, PayloadAction<string | number>> = (
  state,
  action,
) => {
  state.firstEquipmentID = action.payload;
};

const _setEquipmentsSlot: CaseReducer<
  TEquipmentUpgradeState,
  PayloadAction<TCollectionCharacters>
> = (state, action) => {
  state.equipments = [...state.equipments, action.payload];
};

const _setUnSelectEquipmentSlot: CaseReducer<TEquipmentUpgradeState, PayloadAction<number>> = (
  state,
  action,
) => {
  state.equipments = state.equipments.filter((item) => {
    return item.id !== action.payload;
  });
};

const _setClearUpgradeEquipmentsData: CaseReducer<TEquipmentUpgradeState> = (state) => {
  state.equipments = [];
  state.filtersEquipmentList = initialState.filtersEquipmentList;
};

const _setDefaultUpgradeEquipment: CaseReducer<TEquipmentUpgradeState> = (state) => {
  state.firstEquipmentID = "";
  state.firstEquipmentItem = {};
  state.equipments = [];
};

const _handleFilterEquipmentList: CaseReducer<
  TEquipmentUpgradeState,
  PayloadAction<TCollectionQuery>
> = (state, action) => {
  state.filtersEquipmentList = {
    ...state.filtersEquipmentList,
    ...action.payload,
  };
};

const _setClearEquipmentList: CaseReducer<TEquipmentUpgradeState> = (state) => {
  state.equipmentList = [];
  state.filtersEquipmentList = {
    page: 1,
    limit: 20,
    totalPage: 0,
  };
};

const _setClearNewEquipment: CaseReducer<TEquipmentUpgradeState> = (state) => {
  state.newEquipment = undefined;
};

const _handlePlusPageFilter: CaseReducer<TEquipmentUpgradeState> = (state) => {
  state.filtersEquipmentList.page = state.filtersEquipmentList.page
    ? state.filtersEquipmentList.page + 1
    : state.filtersEquipmentList.page;
};

const equipmentUpgradeSlice = createSlice({
  name: "equipmentUpgradeSlice",
  initialState,
  reducers: {
    setUnSelectEquipmentSlot: _setUnSelectEquipmentSlot,
    setFirstEquipmentId: _setFirstEquipmentId,
    setEquipmentsSlot: _setEquipmentsSlot,
    setDefaultUpgradeEquipment: _setDefaultUpgradeEquipment,
    setClearUpgradeEquipmentsData: _setClearUpgradeEquipmentsData,
    handleFilterEquipmentList: _handleFilterEquipmentList,
    setClearEquipmentList: _setClearEquipmentList,
    setClearNewEquipment: _setClearNewEquipment,
    handlePlusPageFilter: _handlePlusPageFilter,
  },
  extraReducers: (builder) => {
    builder.addMatcher(nftsApi.endpoints.getOneEquipment.matchFulfilled, (state, action) => {
      if (state.firstEquipmentID) {
        state.firstEquipmentItem = action.payload.data;
      }
    });
    builder.addMatcher(
      equipmentApi.endpoints.getEquipmentUpgradeFee.matchFulfilled,
      (state, action) => {
        state.upgradeFee = action.payload.data;
      },
    );
    builder.addMatcher(equipmentApi.endpoints.setUpgrade.matchFulfilled, (state, action) => {
      state.newEquipment = action.payload.data;
    });

    //Get equipment list
    builder.addMatcher(
      equipmentApi.endpoints.getEquipmentUpgrade.matchFulfilled,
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
        state.equipmentList = [
          ...state.equipmentList,
          ...(equipmentList as unknown as TCollectionCharacters[]),
        ];

        state.filtersEquipmentList.totalPage = action.payload.totalPage;
      },
    );
  },
});

export const equipmentUpgradeActions = equipmentUpgradeSlice.actions;
export default equipmentUpgradeSlice.reducer;
