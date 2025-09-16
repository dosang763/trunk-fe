import { LEGAL_TYPE } from "@/constants/enum";
import useLegal from "@/stores/legal/useLegal";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

const CookiePolicy = () => {
  const t = useTranslations("common");

  const { legalList, isLoading, fetchLegalList } = useLegal();
  const cookie = legalList?.[0] || {};

  useEffect(() => {
    fetchLegalList({ type: LEGAL_TYPE.COOKIE_POLICY });
  }, [fetchLegalList]);

  // Check if the document was updated (updatedAt is different from createdAt)
  const isUpdated =
    cookie.updatedAt &&
    cookie.createdAt &&
    cookie.updatedAt !== cookie.createdAt;
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2 dark:text-white">
        {t("help.cookie")}
      </h1>
      {isLoading ? (
        <>Loading...</>
      ) : cookie.content ? (
        <div className="bg-tertiary/8 rounded-[8px] border border-secondary/18 px-10 pt-5 pb-[60px]">
          <div className="text-secondary/60 dark:text-neutral-gray8/60 text-tiny leading-[130%] font-medium ml-auto text-right">
            {cookie.createdAt && getTimeAgo(cookie.createdAt)}
            {isUpdated && `, ${t("notifications.updated-at")}`}
          </div>
          <div
            className="ck-content min-h-[50vh] text-left text-base leading-[22px] text-secondary/60 mt-[30px] whitespace-pre-line dark:text-neutral-gray8/60"
            dangerouslySetInnerHTML={{ __html: cookie.content }}
          ></div>
        </div>
      ) : null}
    </div>
  );
};

export default CookiePolicy;
