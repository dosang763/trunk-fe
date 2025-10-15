"use client";

import AppTab from "@/components/base/AppTab";
import { tabList } from "./helper";
import ManageAccount from "./manage-account/ManageAccount";
import ManageSubscription from "./manage-subscription/ManageSubscription";
import { useEffect } from "react";
import useManageAccount from "./hooks/useManageAccount";
import { useTranslations } from "next-intl";
import {
  IResponsePayment,
  useListenPaymentCompleted,
} from "@/hooks/useListenPaymentCompleted";
import { useAppDispatch } from "@/stores/hook";
import { useListenCancelRefundPayment } from "@/hooks/useListenCancelRefundPayment";
import { authAsyncActions } from "@/stores/auth/authSlice";
import useAuth from "@/hooks/useAuth";
interface MyAccountProps {
  tab: string;
}
const MyAccount = ({ tab }: MyAccountProps) => {
  const dispatch = useAppDispatch();
  const { setIsDeleteAccount } = useManageAccount();
  const { profile } = useAuth();
  const t = useTranslations("common");
  const tabSelected =
    tab === tabList[1].value ? tabList[1].value : tabList[0].value;
  useEffect(() => {
    setIsDeleteAccount(false);
  }, [setIsDeleteAccount, tabSelected]);

  useListenCancelRefundPayment((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      dispatch(authAsyncActions.getProfile());
    }
  });

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      dispatch(authAsyncActions.getProfile());
    }
  });

  return (
    <div className="min-h-[calc(100vh-64px)] bg-neutral-gray4 dark:bg-primary2">
      <div className="border-b border-secondary/18 bg-white dark:bg-primary2">
        <AppTab
          withLink
          listTab={tabList.map((s) => ({
            ...s,
            label: t(`manage-account.${s.value}`),
          }))}
          tab={tabSelected}
          className="container max-w-6xl1 mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0"
        />
      </div>
      {tabSelected === tabList[0].value && <ManageAccount />}
      {tabSelected === tabList[1].value && <ManageSubscription />}
    </div>
  );
};

export default MyAccount;
