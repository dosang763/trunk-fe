"use client";

import { DELETE_STEP } from "@/constants/enum";
import { useState } from "react";
import StepEnterPassword from "./StepEnterPassword";
import StepConfirm from "./StepConfirm";
import SectionGrid from "../../components/SectionGrid";
import { useAppSelector } from "@/stores/hook";
import { useTranslations } from "next-intl";

const DeleteStep = () => {
  const t = useTranslations("common");
  const loginMethod = useAppSelector((state) => state.auth.loginInfo.method);
  const isSNS = loginMethod !== "email";
  const [step, setStep] = useState<DELETE_STEP>(
    isSNS ? DELETE_STEP.CONFIRM : DELETE_STEP.ENTER_PASSWORD
  );
  const [password, setPassword] = useState<string>("");

  const handlePasswordSubmit = (passwordValue: string) => {
    setPassword(passwordValue);
    setStep(DELETE_STEP.CONFIRM);
  };

  return (
    <SectionGrid title={t("manage-account.delete-account")}>
      {step === DELETE_STEP.ENTER_PASSWORD && (
        <StepEnterPassword onHandleSubmit={handlePasswordSubmit} />
      )}
      {step === DELETE_STEP.CONFIRM && <StepConfirm password={password} />}
    </SectionGrid>
  );
};

export default DeleteStep;
