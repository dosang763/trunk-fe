import { EToken_Type } from "./User";

interface IDataListReferral {
  id: number;
  userId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export type TMisstionReferral = "signup_for_toothree" | "signup_for_toomics" | "first_earning";

export interface IDataListMission {
  id: number;
  mission: TMisstionReferral;
  token: EToken_Type;
  reward: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface IDataGetRewardEarned {
  earning: {
    FLKZ: string;
    EP: string;
  };
  clickCount: { views: string };
  misionCount: {
    [key: string]: number;
  };
}

export interface IDataGetChartStatistics {
  label: string[];
  flkz: number[];
  ep: number[];
}

export type TGetListReferralReturn = {
  type: string;
  message: string;
  success: boolean;
  data: IDataListReferral[];
};

export type TAddNewReferralReturn = {
  type: string;
  message: string;
  success: boolean;
  data: IDataListReferral;
};

export type TGetListMissionReturn = {
  type: string;
  message: string;
  success: boolean;
  data: {
    mission: IDataListMission[];
    limitRef: number;
  };
};

export type TGetRewardEarned = {
  type: string;
  message: string;
  success: boolean;
  data: IDataGetRewardEarned;
};

export type TChartTypeFilter = "weekly" | "monthly";

export type TGetChartStatisticsReturn = {
  type: string;
  message: string;
  success: boolean;
  data: IDataGetChartStatistics;
};
