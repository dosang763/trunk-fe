import AppAccordion from "@/components/base/AppAccordion";
import useQuestionAnswer from "@/stores/question-answer/useQuestionAnswer";
import { getTimeAgo } from "@/utils/utils";
import { useCallback, useEffect } from "react";
import { useTranslations } from "next-intl";
import { IQuestionAnswer } from "@/stores/question-answer/QuestionAnswerService.type";

const MyQueries = ({ openId }: { openId?: number }) => {
  const { qaList, fetchQuestionAnswerList, markReadQA } = useQuestionAnswer();
  const t = useTranslations("common");

  const handleClickItem = useCallback(
    (id: number, expanded?: boolean) => {
      if (expanded) {
        markReadQA({ id });
      }
    },
    [markReadQA]
  );

  useEffect(() => {
    fetchQuestionAnswerList();
  }, [fetchQuestionAnswerList]);

  // Show empty state when there are no queries
  if (!qaList || qaList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-5 bg-gray-100 rounded-[10px]">
        <div className="text-center max-w-md">
          <h3
            className="text-center font-bold text-primary2 dark:text-primary2 mb-2"
            style={{
              fontSize: "20px",
              lineHeight: "130%",
              letterSpacing: "0px",
            }}
          >
            {t("qa.no-queries-title")}
          </h3>
          <p
            className="text-center font-medium text-secondary/60 dark:text-text-secondary/60"
            style={{
              fontSize: "14px",
              lineHeight: "20px",
              letterSpacing: "-1%",
            }}
            dangerouslySetInnerHTML={{ __html: t("qa.no-queries-description") }}
          ></p>
        </div>
      </div>
    );
  }

  return (
    <AppAccordion
      list={qaList.map((i: IQuestionAnswer) => ({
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
      openAndScrollId={openId}
      onClickItem={handleClickItem}
    />
  );
};

export default MyQueries;
