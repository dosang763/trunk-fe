import { ISubscriptionProfile } from "@/stores/auth/AuthService.type";
import { IData, IDataWithPage, IResponseData } from "../type";

export interface ISubscriptionPlan {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  description: string;
  price: number;
  discountPrice: null;
  discountRate: number;
  isPopular: boolean;
  currency: string;
  status: string;
  duration: number;
  subheader: string;
}
export interface IRegisterSubscriptionRes {
  paymentId: number;
  orderId: string;
  approvalUrl: string;
  amount: number;
  currency: string;
  paymentMethod: string;
}

export type TRegisterSubscriptionParams = {
  planId: number;
  paymentMethod: string;
  currency: string;
};
export type TSubscriptionResponse = IData<ISubscriptionPlan[]>;
export type TRegisterSubscriptionResponse = IData<IRegisterSubscriptionRes>;

export interface IHistorySubscription {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: null;
  amount: string;
  currency: string;
  status: string;
  method: string;
  idempotencyKey: string;
  providerTransactionId: null;
  providerTransactionStatus: null;
  subscription: ISubscriptionProfile;
}
export type THistorySubscriptionResponse = IResponseData<
  IDataWithPage<IHistorySubscription[]>
>;
