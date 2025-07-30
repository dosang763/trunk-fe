"use client";

import AppTab from "@/components/base/AppTab";
import { tabList } from "./helper";
import Notifications from "./Notifications";
import AppSelectBox from "@/components/base/AppSelectBox";
import { usePathname, useRouter } from "next/navigation";
import FAQ from "./FAQ";
import QuestionAnswer from "./question-answer/QuestionAnswer";

interface HelpProps {
  tab: string;
}

const Help = ({ tab }: HelpProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const tabSelected =
    tabList.find((i) => i.value === tab)?.value || tabList[0].value;
  const onHandleChange = (value: string | number) => {
    router.push(`${pathname}?tab=${value}`);
  };
  return (
    <div className="min-h-[calc(100vh-64px)] bg-white">
      <div className="border-b border-secondary/18 bg-white">
        <AppTab
          withLink
          listTab={tabList}
          tab={tabSelected}
          className="container max-w-6xl1 mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0 hidden lg:flex"
        />
      </div>
      <AppSelectBox
        defaultValue={tabSelected}
        options={tabList}
        onChange={onHandleChange}
        className="container max-w-8xl mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0 flex lg:hidden"
      />
      {tabSelected === tabList[0].value && <Notifications />}
      {tabSelected === tabList[1].value && <FAQ />}
      {tabSelected === tabList[2].value && <QuestionAnswer />}
    </div>
  );
};

export default Help;
