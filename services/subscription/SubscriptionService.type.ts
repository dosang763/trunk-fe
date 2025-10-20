import { ISubscriptionProfile } from "@/stores/auth/AuthService.type";
import { IData, IDataWithPage, IResponseData } from "../type";
import { PaymentStatus } from "@/constants/enum";

export interface ISubscriptionPlan {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  name: string;
  subheader: string;
  description: string;
  price: number;
  currency: string;
  paypalPrice: number;
  paypalCurrency: string;
  discountRate: number;
  discountPrice: number;
  duration: number;
  isPopular: boolean;
  status: string;
  type: string;
  liveProductId: null | string;
  livePlanId: null | string;
  sanboxProductId: string;
  sanboxPlanId: string;
  language: Language;
  originalPrice: number;
  pricePerDuration: number;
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
  status: PaymentStatus;
  method: string;
  idempotencyKey: string;
  providerTransactionId: null;
  providerTransactionStatus: null;

  originalAmount: number;
  originalDiscountPrice: number;
  originalCurrency: string;
  languageId: number;
  paymentType: string;
  providerOrderId: null;
  providerCaptureId: null;
  providerPaymentId: string;
  providerSubscriptionId: string;
  metadata: Metadata;
  subscription: Subscription;
  ip: string;
  platform: string;
  isFirstPurchase: boolean;
  refundedAt: null;
  refundAmount: null;
  refundCurrency: null;
  refundId: null;
  reversedAt: null;
  reversalAmount: null;
  reversalCurrency: null;
  reversalId: null;
  endSubscriptionPeriod?: string | null;
  startSubscriptionPeriod?: string | null;
  isActive: boolean;
}

export interface Metadata {
  webhookData: WebhookDataClass;
}

export interface WebhookDataClass {
  id: string;
  links: Link[];
  state: string;
  amount: Amount;
  custom: string;
  create_time: Date;
  update_time: Date;
  payment_mode: string;
  invoice_number: string;
  transaction_fee: TransactionFee;
  billing_agreement_id: string;
  protection_eligibility: string;
  protection_eligibility_type: string;
}

export interface Amount {
  total: string;
  details: Details;
  currency: string;
}

export interface Details {
  subtotal: string;
}

export interface Link {
  rel: string;
  href: string;
  method: string;
}

export interface TransactionFee {
  value: string;
  currency: string;
}

export interface Subscription {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  status: string;
  startedAt: string;
  expiresAt: string;
  autoRenew: boolean;
  isTrial: boolean;
  isDiscounted: boolean;
  trialDays: number;
  type: string;
  provider: string;
  providerSubscriptionId: string;
  providerPlanId: string;
  nextBillingTime: string;
  lastPaymentTime: string;
  lastFailedPaymentTime: null;
  failedPaymentCount: number;
  providerData: WebhookDataClass;
  cancelledAt: string | null;
  suspendedAt: string | null;
  reactivatedAt: string | null;
  cancellationReason: string | null;
  suspensionReason: string | null;
  subscriptionPlan: SubscriptionPlan;
}

export interface SubscriptionPlan {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  name: string;
  subheader: string;
  description: string;
  price: number;
  currency: string;
  paypalPrice: number;
  paypalCurrency: string;
  discountRate: number;
  discountPrice: number;
  isPopular: boolean;
  duration: number;
  status: string;
  type: string;
  liveProductId: null;
  livePlanId: null;
  sanboxProductId: string;
  sanboxPlanId: string;
  languageId: number;
  language: Language;
}

export interface Language {
  id: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  key: string;
  value: string;
  group: string;
  order: number;
  status: string;
}

export type THistorySubscriptionResponse = IResponseData<
  IDataWithPage<IHistorySubscription[]>
>;
