"use client";

import AppTab from "@/components/base/AppTab";
import useAuth from "@/hooks/useAuth";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { tabList } from "./helper";
import useManageAccount from "./hooks/useManageAccount";
import ManageAccount from "./manage-account/ManageAccount";
import ManageSubscription from "./manage-subscription/ManageSubscription";
interface MyAccountProps {
  tab: string;
}
const MyAccount = ({ tab }: MyAccountProps) => {
  const { isAuth } = useAuth();
  const { setIsDeleteAccount } = useManageAccount();
  const t = useTranslations("common");
  const tabSelected =
    tab === tabList[1].value ? tabList[1].value : tabList[0].value;
  useEffect(() => {
    setIsDeleteAccount(false);
  }, [setIsDeleteAccount, tabSelected]);

  useEffect(() => {
    if (!isAuth) {
      window.location.href = `/`;
    }
  }, [isAuth]);

  console.log(isAuth)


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
