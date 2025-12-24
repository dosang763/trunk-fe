"use client";

import AppSelectBox from "@/components/base/AppSelectBox";
import AppTab from "@/components/base/AppTab";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";
import FAQ from "./FAQ";
import { tabList } from "./helper";
import Notifications from "./notifications/Notifications";
import PrivacyPolicy from "./PrivacyPolicy";
import QuestionAnswer from "./question-answer/QuestionAnswer";
import TermOfService from "./TermOfService";

interface HelpProps {
  tab: string;
  id?: string;
}

const Help = ({ tab, id }: HelpProps) => {
  const t = useTranslations("common");
  const router = useRouter();
  const pathname = usePathname();
  const { token, isAuth } = useAuth();
  const { openModal } = useModal();

  const tabSelected = useMemo(() => {
    return tabList.find((i) => i.value === tab)?.value || tabList[0].value;
  }, [tab]);

  const onHandleChange = (value: string | number) => {
    if (value === tabList[2].value && (!isAuth || !token)) {
      openModal({
        type: "popup/login",
        propsState: {
          onConfirmHandler: () => {
            router.push(`${pathname}?tab=${value}`);
          },
        },
      });
      return false;
    } else {
      router.push(`${pathname}?tab=${value}`);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px-276px)] bg-white dark:bg-white">
      <div className="border-b border-secondary/18 bg-white dark:bg-white">
        <AppTab
          partCurrent="help"
          withLink
          listTab={tabList.map((i) => ({
            ...i,
            label: t(`help.${i.value}`),
          }))}
          tab={tabSelected}
          customTextHelp="text-primary2"
          customBorderHelp="border-primary2!"
          allowChangeTab={(tab) => {
            if (tab === tabList[2].value && (!isAuth || !token)) {
              openModal({
                type: "popup/login",
                propsState: {
                  onConfirmHandler: () => {
                    router.push(`${pathname}?tab=${tab}`);
                  },
                },
              });
              return false;
            }
            return true;
          }}
          className="container max-w-6xl1 mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0 hidden lg:flex"
        />
      </div>
      <div className="container max-w-6xl1 mx-auto px-5 pt-3.5! sm:pt-[30px] border-b-0 flex lg:hidden">
        <AppSelectBox
          value={tabSelected}
          options={tabList}
          onChange={onHandleChange}
          className="w-full"
        />
      </div>
      {tabSelected === tabList[0].value && <Notifications />}
      {tabSelected === tabList[1].value && <FAQ />}
      {tabSelected === tabList[2].value && <QuestionAnswer id={id} />}
      {tabSelected === tabList[3].value && <TermOfService />}
      {tabSelected === tabList[4].value && <PrivacyPolicy />}
      {/* {tabSelected === tabList[5].value && <CookiePolicy />} */}
    </div>
  );
};

export default Help;
