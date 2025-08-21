"use client";

import AppRadio from "@/components/base/AppRadio";
import SectionGrid from "../components/SectionGrid";
import { GENRE } from "@/constants/enum";
import AppCheckbox from "@/components/base/AppCheckbox";
import useManageAccount from "../hooks/useManageAccount";
import { useTranslations } from "next-intl";

const genderOptions = [
  { value: GENRE.MALE, label: "male" },
  { value: GENRE.FEMALE, label: "female" },
  { value: GENRE.OTHER, label: "other" },
];

const Gender = () => {
  const t = useTranslations("common");

  const { onHandleSubmit, profile } = useManageAccount();
  const gender = profile?.gender ? profile?.gender : GENRE.OTHER;

  const onHandleSubmitGender = (data: GENRE) => {
    onHandleSubmit({
      gender: data,
    });
  };
  const onHandleSubmitAgree = (data: boolean) => {
    onHandleSubmit({
      agreeUseInfomation: data,
    });
  };

  return (
    <SectionGrid title={t("my-profile.gender")}>
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {genderOptions.map(({ value, label }) => (
            <AppRadio
              key={value}
              name="gender"
              value={value}
              checked={gender === value}
              onChange={() => onHandleSubmitGender(value)}
            >
              {t(`manage-account.${label}`)}
            </AppRadio>
          ))}
        </div>
        <div className="border-t-0 sm:border-t border-secondary">
          <AppCheckbox
            className="mt-5 dark:text-white"
            size="l"
            checked={profile?.agreeUseInfomation || false}
            onChange={(e) => onHandleSubmitAgree(e.target.checked)}
          >
            {t("manage-account.check-option")}
          </AppCheckbox>
          <div className="mt-4 text-tiny leading-[130%] text-secondary/60 font-medium dark:text-neutral-gray8/60">
            {t("manage-account.check-option-note")}
          </div>
        </div>
      </div>
    </SectionGrid>
  );
};

export default Gender;
