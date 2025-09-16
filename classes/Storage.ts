export const KEYS = [
  "isAuth",
  "email",
  "isConnected",
  "theme",
  "transactions",
  "currentAccount",
  "listAccountStorage",
  "wallet",
  "listAccountOfAllEmail",
  "keyAllowAccessLogin",
  "error",
  "message",
  "syncSuccess",
  "syncError",
  "ref",
  "isActiveMyPlan",
] as const;
export type TLocalStorageKey = (typeof KEYS)[number];
export const LOCAL_STORAGE_KEYS: {
  [key in TLocalStorageKey]: string;
} = {
  isAuth: "isAuth",
  email: "email",
  isConnected: "isConnected",
  theme: "theme",
  transactions: "transactions",
  currentAccount: "currentAccount",
  listAccountStorage: "listAccountStorage",
  wallet: "wallet",
  listAccountOfAllEmail: "listAccountOfAllEmail",
  keyAllowAccessLogin: "keyAllowAccessLogin",
  error: "error",
  message: "message",
  syncSuccess: "syncSuccess",
  syncError: "syncError",
  ref: "ref",
  isActiveMyPlan: "isActiveMyPlan",
};

export const ERROR_LOGIN_SOCIAL = {
  EXISTED: "user-existed-but-was-deleted",
};
