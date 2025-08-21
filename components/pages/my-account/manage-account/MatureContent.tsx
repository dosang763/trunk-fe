"use client";

import AppToggle from "@/components/base/AppToggle";
import SectionGrid from "../components/SectionGrid";
import { useAppSelector } from "@/stores/hook";
import useManageAccount from "../hooks/useManageAccount";
import { useTranslations } from "next-intl";

const MatureContent = () => {
  const { onHandleSubmit } = useManageAccount();
  const { profile } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");

  return (
    <SectionGrid title={t("manage-account.mature-content")}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 flex-1">
        <div className="flex flex-col gap-2.5">
          <div className="text-base leading-full text-primary2 font-medium dark:text-white">
            {t("manage-account.show-mature-content")}
          </div>
          <div className="text-tiny leading-[130%] text-secondary/60 font-medium whitespace-pre-line dark:text-neutral-gray8/60">
            {t("manage-account.show-mature-content-note")}
          </div>
        </div>
        <AppToggle
          className="ml-auto"
          checked={profile?.isMatureContent}
          onHandleChange={(data) =>
            onHandleSubmit({
              isMatureContent: data,
            })
          }
        />
      </div>
    </SectionGrid>
  );
};

export default MatureContent;
