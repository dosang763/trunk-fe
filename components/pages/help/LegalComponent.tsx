"use client";

import useLegal from "@/stores/legal/useLegal";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import classNames from "classnames";

interface LegalComponentProps {
  type: string;
}
const LegalComponent = ({ type }: LegalComponentProps) => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(768);
  const { legalDetailByName, isLoading, fetchLegalDetailByName } = useLegal();
  console.log(legalDetailByName);

  useEffect(() => {
    if (type) fetchLegalDetailByName({ identifier: type });
  }, [fetchLegalDetailByName, type]);

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2">{t("help.terms")}</h1>
      {isLoading ? (
        <>Loading...</>
      ) : legalDetailByName?.content ? (
        <div
          className={classNames(
            "bg-tertiary/8 rounded-[8px] border border-secondary/18 px-10 pt-5 ",
            {
              "px-5 pb-[30px]": isMobile,
              "px-10 pb-[60px] ": !isMobile,
            }
          )}
        >
          <div className="text-secondary/60 text-tiny leading-[130%] font-medium ml-auto text-right">
            {getTimeAgo(legalDetailByName?.updatedAt)},{" "}
            {t("notifications.updated-at")}
          </div>
          <div
            className="ck-content min-h-[50vh] text-left text-base leading-[22px] text-secondary/60 mt-[30px] whitespace-pre-line"
            dangerouslySetInnerHTML={{
              __html: legalDetailByName?.content || "",
            }}
          ></div>
        </div>
      ) : null}
    </div>
  );
};

export default LegalComponent;
