"use client";

import AppTab from "@/components/base/AppTab";
import { tabList } from "./helper";
import Notifications from "./notifications/Notifications";
import { usePathname, useRouter } from "next/navigation";
import FAQ from "./FAQ";
import QuestionAnswer from "./question-answer/QuestionAnswer";
import AppSelectBox from "@/components/base/AppSelectBox";
import { useEffect, useMemo } from "react";
import useLegal from "@/stores/legal/useLegal";
import { LEGAL_TYPE } from "@/constants/enum";
import LegalComponent from "./LegalComponent";

interface HelpProps {
  tab: string;
}

const Help = ({ tab }: HelpProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { legalList, fetchLegalList } = useLegal();

  const tabListMerged = useMemo(
    () => [
      ...tabList,
      ...legalList.map((i) => ({ value: i.name, label: i.title })),
    ],
    [legalList]
  );
  const tabSelected = useMemo(
    () => tabListMerged.find((i) => i.value === tab)?.value || "",
    [tab, tabListMerged]
  );
  const onHandleChange = (value: string | number) => {
    router.push(`${pathname}?tab=${value}`);
  };

  const nameUniques = useMemo(() => legalList.map((i) => i.name), [legalList]);

  console.log(legalList, nameUniques);

  useEffect(() => {
    fetchLegalList({ type: LEGAL_TYPE.TERM_OF_USE });
  }, [fetchLegalList]);
  return (
    <div className="min-h-[calc(100vh-64px)] bg-white">
      <div className="border-b border-secondary/18 bg-white">
        <AppTab
          withLink
          listTab={tabListMerged}
          tab={tabSelected}
          className="container max-w-6xl1 mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0 hidden lg:flex"
        />
      </div>
      <div className="container max-w-6xl1 mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0 flex lg:hidden">
        <AppSelectBox
          defaultValue={tabSelected}
          options={tabList}
          onChange={onHandleChange}
          className="w-full"
        />
      </div>
      {tabSelected === tabList[0].value && <Notifications />}
      {tabSelected === tabList[1].value && <FAQ />}
      {tabSelected === tabList[2].value && <QuestionAnswer />}
      {nameUniques.includes(tabSelected) && (
        <LegalComponent type={tabSelected} />
      )}
      {/* {tabSelected === tabList[3].value && <TermOfService />}
      {tabSelected === tabList[4].value && <PrivacyPolicy />}
      {tabSelected === tabList[5].value && <CookiePolicy />} */}
    </div>
  );
};

export default Help;
