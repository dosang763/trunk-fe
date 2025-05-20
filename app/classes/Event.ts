import { EToken_Type } from "./User";

export enum EEventStatus {
  UPCOMING = "upcoming",
  ONGOING = "ongoing",
  ENDED = "ended",
}

export enum EEventMethod {
  AUTOMATIC_JOIN = "automatic_join",
  AUTOMATIC_END = "automatic_end",
  MANUAL = "manual",
}

export enum EEventLimitType {
  USER = "user",
  GT = "gt",
  RT = "rt",
}

export enum EEventUserStatus {
  UNQUALIFIED = "unqualified",
  QUALIFIED = "qualified",
  EARNED = "earned",
}

export enum EEventPartnerSite {
  TOOTHREE = "toothree",
  TOOMICS = "toomics",
}

export type TEvent = {
  id: number;
  name: string;
  type: string;
  status: EEventStatus;
  startDate: string;
  endDate: string;
  paymentMethod: EEventMethod;
  token: EToken_Type;
  amount: string;
  limitType: EEventLimitType;
  limitAmount: string;
  partnerSite: EEventPartnerSite;
  contentsCode: string;
  missionEpisode: number;
  link: string;
  eventDetail: string;
  imageUrl: string;
  thumbnailUrl: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  userQualifiedCout: number;
  thisUserCompleted: boolean;
  thisUserReceiveAmount: string;
  thisUserMissionEpisode: number;
};

export type TEventReturns = {
  type: string;
  message: string;
  success: boolean;
  data: TEvent[];
};

export type TEventQuery = {
  page: number;
  limit: number;
  status: string;
  name?: string;
};

export type TStaticsThisUserEvent = {
  completedCount: number;
  joinedCount: number;
  receivedGT: string;
  receivedRT: string;
  availableEventGT: string;
  availableEventRT: string;
  availableEventCount: number;
};
