import { LEGAL_TYPE } from "@/constants/enum";
import useLegal from "@/stores/legal/useLegal";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import classNames from "classnames";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

const PrivacyPolicy = () => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(768);
  const { legalList, isLoading, fetchLegalList } = useLegal();
  const privacy = legalList?.[0] || {};
  useEffect(() => {
    fetchLegalList({ type: LEGAL_TYPE.PRIVACY_POLICY });
  }, [fetchLegalList]);

  // Check if the document was updated (updatedAt is different from createdAt)
  const isUpdated =
    privacy.updatedAt &&
    privacy.createdAt &&
    privacy.updatedAt !== privacy.createdAt;

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[0px] mt-[20px] sm:mt-[30px] flex flex-col gap-[20px] sm:gap-[30px]">
      <h1 className="font-extrabold text-[20px] sm:text-[28px] text-primary2 dark:text-primary2">
        {t("help.privacy")}
      </h1>
      {isLoading ? (
        <>Loading...</>
      ) : privacy.content ? (
        <div
          className={classNames(
            "bg-tertiary/8 rounded-[8px] border border-secondary/18  pt-5 ",
            {
              "px-5 pb-[30px]": isMobile,
              "px-10 pb-[60px] ": !isMobile,
            }
          )}
        >
          <div className="text-secondary/60 dark:text-neutral-gray8/60 text-tiny leading-[130%] font-medium ml-auto text-right dark:text-primary2">
            {privacy.createdAt && getTimeAgo(privacy.createdAt)}
            {isUpdated && `, ${t("notifications.updated-at")}`}
          </div>
          <div
            className="ck-content min-h-[50vh] text-left text-base leading-[22px] text-primary2 mt-[30px] whitespace-pre-line dark:text-primary2"
            dangerouslySetInnerHTML={{ __html: privacy.content }}
          ></div>
        </div>
      ) : null}
    </div>
  );
};

export default PrivacyPolicy;
