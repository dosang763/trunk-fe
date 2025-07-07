"use client";

import AppTab from "@/components/base/AppTab";
import { tabList } from "./helper";
import ManageAccount from "./manage-account/ManageAccount";
import ManageSubscription from "./manage-subscription/ManageSubscription";
interface MyAccountProps {
  tab: string;
}
const MyAccount = ({ tab }: MyAccountProps) => {
  const tabSelected =
    tab === tabList[1].value ? tabList[1].value : tabList[0].value;
  // const [isLoading, setIsLoading] = useState(false);
  // const [isUnderSm] = useWindowResizeMobile(640);
  return (
    <div className="min-h-[calc(100vh-64px)] bg-neutral-gray4">
      <div className="border-b border-secondary/18 bg-white">
        <AppTab
          withLink
          listTab={tabList}
          tab={tabSelected}
          className="container max-w-8xl mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0"
        />
      </div>
      {tabSelected === tabList[0].value && <ManageAccount />}
      {tabSelected === tabList[1].value && <ManageSubscription />}
    </div>
  );
};

export default MyAccount;
