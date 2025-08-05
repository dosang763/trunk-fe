"use client";

import AppRadio from "@/components/base/AppRadio";
import SectionGrid from "../components/SectionGrid";
import { GENRE } from "@/constants/enum";
import AppCheckbox from "@/components/base/AppCheckbox";
import useManageAccount from "../hooks/useManageAccount";

const genderOptions = [
  { value: GENRE.MALE, label: "Male" },
  { value: GENRE.FEMALE, label: "Female" },
  { value: GENRE.OTHER, label: "I prefer not to say" },
];

const Gender = () => {
  const { onHandleSubmit, profile } = useManageAccount();
  const gender = profile?.gender ? profile?.gender : GENRE.OTHER;
  console.log(profile);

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
    <SectionGrid title="Gender">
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
              {label}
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
            (optional) Agree to the Collection and Use of Personal Information
            More
          </AppCheckbox>
          <div className="mt-4 text-tiny leading-[130%] text-secondary/60 font-medium dark:text-neutral-gray8/60">
            Submission of this information is voluntary and will solely be used
            for personalization purposes.
          </div>
        </div>
      </div>
    </SectionGrid>
  );
};

export default Gender;
