"use client";

import CategoryTabs from "@/components/common/CategoryTabs";
import { useState } from "react";
import SubmitForm from "./SubmitForm";
import MyQueries from "./MyQueries";

const listTab = [
  {
    id: 1,
    label: "Submit a Request",
    dot: false,
  },
  {
    id: 2,
    label: "My Previous Queries",
    dot: true,
  },
];
const QuestionAnswer = () => {
  const [tab, setTab] = useState(listTab[0].id);
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2">1:1 Q&A</h1>
      <CategoryTabs tabSelected={tab} listTab={listTab} onTabChange={setTab} />
      {tab === listTab[0].id && <SubmitForm />}
      {tab === listTab[1].id && <MyQueries />}
    </div>
  );
};

export default QuestionAnswer;
