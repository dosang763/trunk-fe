"use client";

import { DELETE_STEP } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import { useTranslations } from "next-intl";
import { useState } from "react";
import SectionGrid from "../../components/SectionGrid";
import StepConfirm from "./StepConfirm";
import StepEnterPassword from "./StepEnterPassword";
import { EUserLoginMethod } from "@/stores/auth/authSlice";

const DeleteStep = () => {
  const t = useTranslations("common");
  const { loginInfo } = useAuth();
  const loginMethod = loginInfo.method;
  const isSNS = loginMethod !== EUserLoginMethod.NORMAL;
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
