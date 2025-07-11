import { IData } from "../type";

export interface ISubscriptionPlan {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  description: string;
  price: string;
  discountPrice: null;
  isPopular: boolean;
  durationDays: number;
  currency: string;
  status: string;
}

export type TRegisterSubscriptionParams = {
  planId: number;
  paymentMethod: string;
  currency: string;
};
export type TSubscriptionResponse = IData<ISubscriptionPlan[]>;
