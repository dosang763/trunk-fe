import useModal from "@/hooks/useModal";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useCallback } from "react";
import { tabList } from "../help/helper";

export const TermsAgreement = () => {
  const t = useTranslations("common");
  const { shift } = useModal();

  const handleLinkClick = useCallback(() => {
    shift();
  }, [shift]);
  return (
    <div className="text-tiny leading-[130%] text-secondary/30 text-center dark:text-neutral-gray8/30">
      {t("log-in.log-in-note")}
      <Link
        href={`/help/${tabList[3].value}`}
        className="underline"
        onClick={handleLinkClick}
      >
        {t("log-in.terms")}
      </Link>{" "}
      {t("log-in.and")}{" "}
      <Link
        href={`/help/${tabList[5].value}`}
        className="underline"
        onClick={handleLinkClick}
      >
        {t("log-in.privacy")}
      </Link>
      . {t("log-in.of-smiletoon")}
    </div>
  );
};
