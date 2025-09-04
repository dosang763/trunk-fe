"use client";

import Trash18Icon from "@/public/icons/trash18.svg";
import { useTranslations } from "next-intl";

interface DeleteAccountProps {
  onHandleDelete?: () => void;
}
const DeleteAccount = ({ onHandleDelete }: DeleteAccountProps) => {
  const t = useTranslations("common");
  return (
    <div className="p-5 md:p-10 bg-tertiary/8 rounded-lg flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 lg:gap-2.5">
      <div className="flex flex-col gap-2.5 max-w-[522px] w-full">
        <div className="text-primary text-base leading-[22px] font-medium">
          {t("manage-account.unhappy")}
        </div>
        <div className="text-tiny leading-[130%] text-secondary/60 font-medium dark:text-neutral-gray8/60">
          {t("manage-account.unhappy-note")}
        </div>
      </div>
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-2.5 max-lg:w-full">
        {/* <div className="text-sm leading-5 text-secondary/60 dark:text-neutral-gray8/60">
          {t("manage-account.delete-account-note")}
        </div> */}
        <div
          className="text-sm leading-[18px] font-medium text-primary2 inline-flex cursor-pointer whitespace-nowrap underline dark:text-neutral-gray8/60"
          onClick={onHandleDelete}
        >
          {/* <Trash18Icon /> */}
          {t("manage-account.delete-account-note")}
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
