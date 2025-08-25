import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const TermsAgreement = () => {
  const t = useTranslations("common");

  return (
    <div className="text-tiny leading-[130%] text-secondary/30 text-center dark:text-neutral-gray8/30">
      {t("log-in.log-in-note")}
      <Link href="#" className="underline">
        {t("log-in.terms")}
      </Link>{" "}
      {t("log-in.and")}{" "}
      <Link href="#" className="underline">
        {t("log-in.privacy")}
      </Link>
      . {t("log-in.of-smiletoon")}
    </div>
  );
};
