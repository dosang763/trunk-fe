"use client";

import CategoryTabs, { ICategoryTab } from "@/components/common/CategoryTabs";
import { useEffect, useMemo, useState } from "react";
import SubmitForm from "./SubmitForm";
import MyQueries from "./MyQueries";
import { useTranslations } from "next-intl";
import useQuestionAnswer from "@/stores/question-answer/useQuestionAnswer";
import { QAA_STATUS } from "@/constants/enum";
import { IQuestionAnswer } from "@/stores/question-answer/QuestionAnswerService.type";
import useAuth from "@/hooks/useAuth";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useAppDispatch } from "@/stores/hook";

const listTab: ICategoryTab[] = [
  {
    id: 1,
    label: "submit-request",
    dot: false,
  },
  {
    id: 2,
    label: "my-previous-queries",
    dot: false,
  },
];
const QuestionAnswer = () => {
  const { isAuth } = useAuth();
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const [tab, setTab] = useState(listTab[0].id);
  const { qaList, fetchQuestionAnswerList, hasLocalNew } =
    useQuestionAnswer() as any;

  useEffect(() => {
    // Fetch list to determine unread state for the "N" badge
    fetchQuestionAnswerList();
  }, [fetchQuestionAnswerList]);

  useEffect(() => {
    if (!isAuth) {
      dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    }
  }, [isAuth, dispatch]);

  const hasUnread = useMemo(
    () =>
      hasLocalNew ||
      qaList.some(
        (i: IQuestionAnswer) => i.status === QAA_STATUS.COMPLETE && !i.isRead
      ),
    [qaList, hasLocalNew]
  );
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[0px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-[20px] sm:text-[28px] text-primary2 dark:text-primary2">
        {t("qa.title")}
      </h1>
      <CategoryTabs
        tabSelected={tab}
        listTab={listTab.map((i) => ({
          ...i,
          label: t(`qa.${i.label}`),
          // Show "N" when there are unread admin responses
          dot: i.id === 2 ? hasUnread : false,
        }))}
        onTabChange={setTab}
      />
      {tab === listTab[0].id && <SubmitForm />}
      {tab === listTab[1].id && <MyQueries />}
    </div>
  );
};

export default QuestionAnswer;
