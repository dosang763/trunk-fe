import AppAccordion from "@/components/base/AppAccordion";
import useQuestionAnswer from "@/stores/question-answer/useQuestionAnswer";
import { getTimeAgo } from "@/utils/utils";
import { useCallback, useEffect } from "react";

const MyQueries = () => {
  const { qaList, fetchQuestionAnswerList, markReadQA } = useQuestionAnswer();

  const handleClickItem = useCallback(
    (id: number, expanded?: boolean) => {
      console.log("a", id, expanded);
      if (expanded) {
        markReadQA({ id });
      }
    },
    [markReadQA]
  );

  useEffect(() => {
    fetchQuestionAnswerList();
  }, [fetchQuestionAnswerList]);
  return (
    <AppAccordion
      list={qaList.map((i) => ({
        id: i.id,
        title: i.title,
        content: i.description,
        status: i.status,
        time: getTimeAgo(
          (i as any).createdAtTimestamp
            ? new Date(Number((i as any).createdAtTimestamp)).toISOString()
            : i.createdAt
        ),
        replies: i.res.map((i) => ({
          id: i.id,
          content: i.response,
          time: getTimeAgo(i.createdAt),
          attachments: i.attachments as string[],
        })),
        files: i.files.map((file) => file),
      }))}
      onClickItem={handleClickItem}
    />
  );
};

export default MyQueries;
