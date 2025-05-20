import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import BigNumber from "bignumber.js";
import moment from "moment";
import { ACTIVITY_SUBTYPE, TUserActivities, TUserProfile } from "../../classes/User";
import userApi from "../../services/query/endpoints/user";
import { getAmount } from "../../components/MyActivitiesPanel";

type TDatePicker = {
  from: string;
  to: string;
};

export type TWalletTabSelected =
  | "balance"
  | "transferNfts"
  | "transferTokens"
  | "swap"
  | "manageSightnWallet"
  | "history";

export type TProfileState = {
  myProfile: {
    userProfile?: TUserProfile;
    myActivitiesFilter: TDatePicker;
    tabActivity: "0" | "1";
    filters: {
      page: number;
      take: number;
      total: number;
    };
    totalRowsActivities: number;
    earningList: TUserActivities[];
    spendingList: TUserActivities[];
  };
};

const initialState: TProfileState = {
  myProfile: {
    userProfile: undefined,
    myActivitiesFilter: {
      from: moment().format("YYYY-MM-DD"),
      to: moment().format("YYYY-MM-DD"),
    },
    tabActivity: "0",
    totalRowsActivities: 1,
    filters: {
      page: 1,
      take: 10,
      total: 0,
    },
    earningList: [],
    spendingList: [],
  },
};

const _clearAll: CaseReducer<TProfileState> = (state) => {
  state.myProfile = { ...initialState.myProfile };
};

// Action my profile tab
const _setActivityFilter: CaseReducer<TProfileState, PayloadAction<TDatePicker>> = (
  state,
  action,
) => {
  state.myProfile.myActivitiesFilter = action.payload;
};

const _setTabActivity: CaseReducer<TProfileState, PayloadAction<"0" | "1">> = (state, action) => {
  state.myProfile.tabActivity = action.payload;
};

const _handleProfileChangeFilter: CaseReducer<
  TProfileState,
  PayloadAction<{ page: number; take: number }>
> = (state, action) => {
  state.myProfile.filters = {
    ...state.myProfile.filters,
    page: action.payload.page,
    take: action.payload.take,
  };
};

const profileSlice = createSlice({
  name: "profileSlice",
  initialState,
  reducers: {
    clearAll: _clearAll,
    setActivityFilter: _setActivityFilter,
    setTabActivity: _setTabActivity,
    handleProfileChangeFilter: _handleProfileChangeFilter,
  },
  extraReducers: (builder) => {
    builder.addMatcher(userApi.endpoints.getProfile.matchFulfilled, (state, action) => {
      if (action.payload.data) {
        const {
          totalEpisodesRead,
          totalReadTime,
          GTSpending,
          GTEarned,
          GTAvailable,
          GTBalance,
          RTAvailable,
          RTBalance,
          RTEarned,
          RTSpending,
        } = action.payload.data;
        state.myProfile.userProfile = {
          ...action.payload.data,
          avgTimePerEpisode: new BigNumber(totalReadTime).div(totalEpisodesRead).toFixed(),
          GTSpending: new BigNumber(GTSpending).toFixed(),
          RTSpending: new BigNumber(RTSpending).toFixed(),
          GTEarned: new BigNumber(GTEarned).toFixed(),
          RTEarned: new BigNumber(RTEarned).toFixed(),
          GTAvailable: new BigNumber(GTAvailable).toFixed(),
          RTAvailable: new BigNumber(RTAvailable).toFixed(),
          GTBalance: new BigNumber(GTBalance).toFixed(),
          RTBalance: new BigNumber(RTBalance).toFixed(),
        };
      }
    });
    builder.addMatcher(userApi.endpoints.getUserActivities.matchFulfilled, (state, action) => {
      if (action.payload.data) {
        state.myProfile.totalRowsActivities = action.payload.total;
        switch (state.myProfile.tabActivity) {
          case "0":
            state.myProfile.earningList = action.payload.data.map((item) => {
              return {
                ...item,
                rewardEarned: new BigNumber(item.GTEarning).isZero()
                  ? new BigNumber(item.RTEarning).toFixed()
                  : new BigNumber(item.GTEarning).toFixed(),
                tokenType: new BigNumber(item.GTEarning).isZero() ? "EP" : "FLKZ",
              };
            });
            break;

          case "1":
            state.myProfile.spendingList = action.payload.data.map((item) => {
              return {
                ...item,
                rewardEarned: `${
                  Number(item?.GTSpending) > 0 ? `${BigNumber(item.GTSpending).toFixed()} FLKZ` : ""
                } ${Number(item?.GTSpending) > 0 && Number(item.RTSpending) > 0 ? "&" : ""} ${
                  Number(item?.RTSpending) > 0 ? `${BigNumber(item.RTSpending).toFixed()} EP` : ""
                }
                                ${
                                  Number(item?.GTSpending) === 0 && Number(item.RTSpending) === 0
                                    ? item.subType ===
                                      ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_CHARACTER
                                      ? `${getAmount("Character", item.asset)}`
                                      : item.subType ===
                                          ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_EQUIPMENT
                                        ? `${getAmount("Equipment", item.asset)}`
                                        : item.subType ===
                                            ACTIVITY_SUBTYPE.ADMIN_REQUEST_DEDUCT_BADGE
                                          ? `${getAmount("Badge", item.asset)}`
                                          : ""
                                    : ""
                                }`,
                tokenType: new BigNumber(item.GTSpending).isZero() ? "EP" : "FLKZ",
              };
            });
            break;

          default:
            break;
        }
      }
    });
  },
});

export const profileActions = profileSlice.actions;
export const profileAsyncActions = {};

export default profileSlice.reducer;
