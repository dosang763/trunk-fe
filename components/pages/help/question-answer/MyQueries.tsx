import AppAccordion from "@/components/base/AppAccordion";
import { QAA_TYPE } from "@/constants/enum";
import useQuestionAnswer from "@/stores/question-answer/useQuestionAnswer";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";

const MyQueries = () => {
  const { qaList, fetchQuestionAnswerList } = useQuestionAnswer();

  useEffect(() => {
    fetchQuestionAnswerList();
  }, [fetchQuestionAnswerList]);
  return (
    <AppAccordion
      list={qaList.map((i) => ({
        id: i.id,
        title: i.title,
        content: i.description,
        status: i.responseCheckTime ? QAA_TYPE.COMPLETION : QAA_TYPE.WAITING,
        time: getTimeAgo(i.createdAt),
      }))}
    />
  );
};

export default MyQueries;
