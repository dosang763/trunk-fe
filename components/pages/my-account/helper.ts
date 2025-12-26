import { ITab } from "@/components/base/AppTab";

export const tabList: ITab[] = [
  {
    label: "Manage Account",
    value: "/manage-account?tab=account",
    keyI18n: "account",
  },
  {
    label: "Manage Subscription",
    value: "/manage-account?tab=subscription",
    keyI18n: "subscription",
  },
];
