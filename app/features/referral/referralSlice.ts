import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";
import referralApi from "../../services/query/endpoints/referral";
import {
  IDataGetChartStatistics,
  IDataGetRewardEarned,
  IDataListMission,
  TChartTypeFilter,
} from "../../classes/Referral";

interface IListRefSelectBox {
  label: string;
  value: string;
}

type TReferralState = {
  listReferral: string[];
  listRefSelectBox: IListRefSelectBox[];
  ref: string;
  missionStatistics: IDataGetRewardEarned | null;
  listMissionReward: IDataListMission[];
  refLinkLimit: number;
  tabAnalyticsChart: TChartTypeFilter;
  chartAnalytics: IDataGetChartStatistics;
  bShowReferralTooltip: boolean;
  bRequireRegisterRefCode: boolean;
  bRefCodeExisted: boolean;
};

const initialState: TReferralState = {
  listReferral: [],
  listRefSelectBox: [],
  ref: "",
  missionStatistics: null,
  listMissionReward: [],
  refLinkLimit: 0,
  tabAnalyticsChart: "weekly",
  chartAnalytics: {
    label: [],
    flkz: [],
    ep: [],
  },
  bShowReferralTooltip: false,
  bRequireRegisterRefCode: false,
  bRefCodeExisted: false,
};

const _setShowReferralTooltip: CaseReducer<TReferralState, PayloadAction<boolean>> = (
  state,
  action,
) => {
  state.bShowReferralTooltip = action.payload;
};

const _setRef: CaseReducer<TReferralState, PayloadAction<string>> = (state, action) => {
  state.ref = action.payload;
};

const _setTabAnalyticsChart: CaseReducer<TReferralState, PayloadAction<TChartTypeFilter>> = (
  state,
  action,
) => {
  state.tabAnalyticsChart = action.payload;
};

const _setBRequireRegisterRefCode: CaseReducer<TReferralState, PayloadAction<boolean>> = (
  state,
  action,
) => {
  state.bRequireRegisterRefCode = action.payload;
};

const _setBRefCodeExisted: CaseReducer<TReferralState, PayloadAction<boolean>> = (
  state,
  action,
) => {
  state.bRefCodeExisted = action.payload;
};

const referralSlice = createSlice({
  name: "referralSlice",
  initialState,
  reducers: {
    setShowReferralTooltip: _setShowReferralTooltip,
    setRef: _setRef,
    setTabAnalyticsChart: _setTabAnalyticsChart,
    setBRequireRegisterRefCode: _setBRequireRegisterRefCode,
    setBRefCodeExisted: _setBRefCodeExisted,
  },
  extraReducers: (builder) => {
    builder.addMatcher(referralApi.endpoints.getListReferral.matchFulfilled, (state, action) => {
      const data = action.payload.data;
      const list = data.map((item) => {
        return `${process.env.NEXT_PUBLIC_LINK_FOR_REF}${item.name}`;
      });
      const listRefSelectBox = data.map((item) => {
        return { label: item.name, value: item.name };
      });
      listRefSelectBox.unshift({
        label: "All Referral Codes",
        value: "all",
      });
      state.listReferral = list;
      state.listRefSelectBox = listRefSelectBox;
      state.ref = listRefSelectBox[0].value;
    });
    builder.addMatcher(referralApi.endpoints.getListMission.matchFulfilled, (state, action) => {
      state.listMissionReward = action.payload.data.mission;
      state.refLinkLimit = action.payload.data.limitRef;
    });
    builder.addMatcher(referralApi.endpoints.getRewardEarned.matchFulfilled, (state, action) => {
      state.missionStatistics = action.payload.data;
    });
    builder.addMatcher(referralApi.endpoints.getChartStatistics.matchFulfilled, (state, action) => {
      state.chartAnalytics = action.payload.data;
    });
    builder.addMatcher(referralApi.endpoints.addNewReferral.matchRejected, (state) => {
      state.bRefCodeExisted = true;
    });
  },
});

export const referralActions = referralSlice.actions;
export default referralSlice.reducer;
