"use client";

import CategoryTabs from "@/components/common/CategoryTabs";
import { useState } from "react";
import SubmitForm from "./SubmitForm";
import MyQueries from "./MyQueries";
import { useTranslations } from "next-intl";

const listTab = [
  {
    id: 1,
    label: "submit-request",
    dot: false,
  },
  {
    id: 2,
    label: "my-previous-queries",
    dot: true,
  },
];
const QuestionAnswer = () => {
  const t = useTranslations("common");
  const [tab, setTab] = useState(listTab[0].id);
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2 dark:text-white">
        {t("qa.title")}
      </h1>
      <CategoryTabs
        tabSelected={tab}
        listTab={listTab.map((i) => ({
          ...i,
          label: t(`qa.${i.label}`),
        }))}
        onTabChange={setTab}
      />
      {tab === listTab[0].id && <SubmitForm />}
      {tab === listTab[1].id && <MyQueries />}
    </div>
  );
};

export default QuestionAnswer;
