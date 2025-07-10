import { IData } from "../type";

export interface ISubscriptionPlan {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  description: string;
  price: string;
  duration_day: number;
  currency: string;
  status: string;
  subscriptions: unknown[];
}

// export type TSubscriptionRequest = {

// }
export type TSubscriptionResponse = IData<ISubscriptionPlan[]>;
