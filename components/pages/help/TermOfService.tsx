"use client";

import { LEGAL_TYPE } from "@/constants/enum";
import useLegal from "@/stores/legal/useLegal";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import classNames from "classnames";

const TermOfService = () => {
  const { legalList, isLoading, fetchLegalList } = useLegal();
  const [isMobile] = useWindowResizeMobile(768);
  const term = legalList?.[0] || {};
  const t = useTranslations("common");
  useEffect(() => {
    fetchLegalList({ type: LEGAL_TYPE.TERM_OF_USE });
  }, [fetchLegalList]);

  const isUpdated =
    term.updatedAt && term.createdAt && term.updatedAt !== term.createdAt;

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[0px] mt-[20px] sm:mt-[30px] flex flex-col gap-[20px] sm:gap-[30px]">
      <h1 className="font-extrabold text-[20px] sm:text-[28px] text-primary2 dark:text-primary2">
        {t("help.terms")}
      </h1>
      {isLoading ? (
        <>Loading...</>
      ) : term.content ? (
        <div
          className={classNames(
            "bg-tertiary/8 rounded-[8px] border border-secondary/18  pt-5 pb-[60px]",
            {
              "px-5 pb-[30px]": isMobile,
              "px-10 pb-[60px] ": !isMobile,
            }
          )}
        >
          <div className="text-secondary/60 dark:text-neutral-gray8/60 text-tiny leading-[130%] font-medium ml-auto text-right dark:text-primary2">
            {term.createdAt && getTimeAgo(term.createdAt)}
            {isUpdated && `, ${t("notifications.updated-at")}`}
          </div>
          <div
            className="ck-content min-h-[50vh] text-left text-base leading-[22px] text-primary2 mt-[30px] whitespace-pre-line dark:text-primary2"
            dangerouslySetInnerHTML={{ __html: term.content }}
          ></div>
        </div>
      ) : null}
    </div>
  );
};

export default TermOfService;
