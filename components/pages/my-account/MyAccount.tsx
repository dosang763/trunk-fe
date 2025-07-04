"use client";

import AppTab from "@/components/base/AppTab";
import { tabList } from "./helper";
import { useState } from "react";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import ManageAccount from "./manage-account/ManageAccount";

const MyAccount = () => {
  const [tab, setTab] = useState<string>(tabList[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [isUnderSm] = useWindowResizeMobile(640);
  return (
    <div className="h-[calc(100vh-64px)]">
      <div className="border-b border-secondary/18">
        <AppTab
          listTab={tabList}
          tab={tab}
          setTab={setTab}
          className="container max-w-8xl mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0"
        />
      </div>
      <div className="bg-neutral-gray4 h-full">
        {tab === tabList[0].value && <ManageAccount />}
        {tab === tabList[1].value && <div>123</div>}
      </div>
    </div>
  );
};

export default MyAccount;
