import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TBadgeFilter = {
  minPrice: string;
  maxPrice: string;
};

export type TCharacterFilter = {
  minPrice: string;
  maxPrice: string;
  minAverageEarning: string;
  maxAverageEarning: string;
  rarity: string | Array<string>;
  mintCount: string;
  tokenEarning: string;
};

export type TEquipmentFilter = {
  minPrice: string;
  maxPrice: string;
  minLevel: string;
  maxLevel: string;
  slot: string | Array<string>;
};

export type TSidebarFilterState = {
  badgeFilter: TBadgeFilter;
  characterFilter: TCharacterFilter;
  equipmentFilter: TEquipmentFilter;
};

export type TFieldName =
  | "priceMinCharacter"
  | "priceMaxCharacter"
  | "avgEarningMin"
  | "avgEarningMax"
  | "mintCount";
export type TFieldNameEquipment = "priceMinEquip" | "priceMaxEquip" | "bonusMin" | "bonusMax";
export type TFieldNameBadge = "priceMinBadge" | "priceMaxBadge";
export type TFieldRarity = "common" | "rare" | "unique" | "heroic" | "legendary";
export type TFieldSlot = "hat" | "ring" | "medicine" | "glasss";

const initialState: TSidebarFilterState = {
  badgeFilter: {
    minPrice: "",
    maxPrice: "",
  },
  characterFilter: {
    minPrice: "",
    maxPrice: "",
    minAverageEarning: "",
    maxAverageEarning: "",
    rarity: [],
    mintCount: "",
    tokenEarning: "",
  },
  equipmentFilter: {
    minPrice: "",
    maxPrice: "",
    minLevel: "",
    maxLevel: "",
    slot: [],
  },
};

const _handleChangeValueField: CaseReducer<TSidebarFilterState, PayloadAction<TCharacterFilter>> = (
  state,
  action,
) => {
  state.characterFilter = action.payload;
};

const _handleChangeValueFieldEquipment: CaseReducer<
  TSidebarFilterState,
  PayloadAction<TEquipmentFilter>
> = (state, action) => {
  state.equipmentFilter = action.payload;
};

const _handleChangeValueFieldBadge: CaseReducer<
  TSidebarFilterState,
  PayloadAction<TBadgeFilter>
> = (state, action) => {
  state.badgeFilter = action.payload;
};

const _handleClearFilter: CaseReducer<TSidebarFilterState, PayloadAction<undefined>> = (state) => {
  state.characterFilter = {
    minPrice: "",
    maxPrice: "",
    minAverageEarning: "",
    maxAverageEarning: "",
    rarity: [],
    mintCount: "",
    tokenEarning: "",
  };
};

const _handleClearFilterEquipment: CaseReducer<TSidebarFilterState, PayloadAction<undefined>> = (
  state,
) => {
  state.equipmentFilter = {
    minPrice: "",
    maxPrice: "",
    minLevel: "",
    maxLevel: "",
    slot: [],
  };
};

const _handleClearFilterBadge: CaseReducer<TSidebarFilterState, PayloadAction<undefined>> = (
  state,
) => {
  state.badgeFilter = {
    minPrice: "",
    maxPrice: "",
  };
};

const _clearAllFilter: CaseReducer<TSidebarFilterState> = (state) => {
  state.characterFilter = { ...initialState.characterFilter };
  state.equipmentFilter = { ...initialState.equipmentFilter };
  state.badgeFilter = { ...initialState.badgeFilter };
};

const sidebarFilterSlice = createSlice({
  name: "accessibility",
  initialState,
  reducers: {
    handleChangeValueField: _handleChangeValueField,
    handleClearFilter: _handleClearFilter,

    handleChangeValueFieldEquipment: _handleChangeValueFieldEquipment,
    handleClearFilterEquipment: _handleClearFilterEquipment,

    handleChangeValueFieldBadge: _handleChangeValueFieldBadge,
    handleClearFilterBadge: _handleClearFilterBadge,
    clearAllFilter: _clearAllFilter,
  },
});

export const sidebarFilterActions = sidebarFilterSlice.actions;

export default sidebarFilterSlice.reducer;
