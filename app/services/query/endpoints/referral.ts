import {
  TAddNewReferralReturn,
  TChartTypeFilter,
  TGetChartStatisticsReturn,
  TGetListMissionReturn,
  TGetListReferralReturn,
  TGetRewardEarned,
} from "../../../classes/Referral";
import api from "../api";

const referralApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getListReferral: builder.query<TGetListReferralReturn, unknown>({
      query: () => ({
        url: "/referral",
      }),
    }),
    addNewReferral: builder.mutation<TAddNewReferralReturn, { name: string; isChecking: boolean }>({
      query: (args) => ({
        url: "/referral",
        method: "POST",
        body: args,
      }),
    }),
    getListMission: builder.query<TGetListMissionReturn, unknown>({
      query: () => ({
        url: "/referral/missions",
      }),
    }),
    getRewardEarned: builder.query<TGetRewardEarned, { ref: string }>({
      query: (args) => ({
        url: "/referral/statistic",
        params: args,
      }),
    }),
    getChartStatistics: builder.query<
      TGetChartStatisticsReturn,
      { type: TChartTypeFilter; ref: string; startDate: string; endDate: string }
    >({
      query: (args) => ({
        url: "/referral/chart",
        params: args,
      }),
    }),
  }),
});

export default referralApi;
