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
import { usePathname, useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";

const listTab: ICategoryTab[] = [
  {
    id: 0,
    label: "submit-request",
    dot: false,
  },
  {
    id: 1,
    label: "my-previous-queries",
    dot: false,
  },
];
const QuestionAnswer = ({ id }: { id?: string }) => {
  const { isAuth } = useAuth();
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const [tab, setTab] = useState(listTab[0].id);
  const { qaList, fetchQuestionAnswerList, hasLocalNew } =
    useQuestionAnswer() as any;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Fetch list to determine unread state for the "N" badge
    fetchQuestionAnswerList();
  }, [fetchQuestionAnswerList]);

  useEffect(() => {
    // If an ID is provided and user is authenticated, switch to MyQueries
    // and let MyQueries open and scroll to the specific item
    if (id && isAuth) {
      setTab(listTab[1].id);
      // Remove `id` from URL after initiating scroll to avoid repeat scrolls
      const timer = setTimeout(() => {
        try {
          const sp = new URLSearchParams(searchParams.toString());
          sp.delete("id");
          const qs = sp.toString();
          const url = qs ? `${pathname}?${qs}` : pathname;
          router.replace(url);
        } catch (e) {
          // noop
        }
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [id, isAuth]);

  useEffect(() => {
    if (!isAuth) {
      dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    }
  // }, [isAuth, dispatch]);
    }, []);

  const hasUnread = useMemo(
    () =>
      hasLocalNew ||
      qaList.some(
        (i: IQuestionAnswer) => i.status === QAA_STATUS.COMPLETE && !i.isRead
      ),
    [qaList, hasLocalNew]
  );

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[0px] mt-[20px] sm:mt-[30px] flex flex-col gap-[20px] sm:gap-[30px]">
      <h1 className="font-extrabold text-[20px] sm:text-[28px] text-primary2 dark:text-primary2">
        {t("qa.title")}
      </h1>
      <CategoryTabs
        tabSelected={tab}
        listTab={listTab.map((i) => ({
          ...i,
          label: t(`qa.${i.label}`),
          // Show "N" when there are unread admin responses
          dot: i.id === 1 ? hasUnread : false,
        }))}
        onTabChange={setTab}
      />
      {tab === listTab[0].id && <SubmitForm />}
      {tab === listTab[1].id && (
        <MyQueries openId={id ? Number(id) : undefined} />
      )}
    </div>
  );
};

export default QuestionAnswer;
