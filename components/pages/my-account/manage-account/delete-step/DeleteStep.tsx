"use client";

import { DELETE_STEP } from "@/constants/enum";
import { useState } from "react";
import StepEnterPassword from "./StepEnterPassword";
import StepConfirm from "./StepConfirm";
import SectionGrid from "../../components/SectionGrid";

const DeleteStep = () => {
  const [step, setStep] = useState<DELETE_STEP>(DELETE_STEP.ENTER_PASSWORD);
  const [password, setPassword] = useState<string>("");

  const handlePasswordSubmit = (passwordValue: string) => {
    setPassword(passwordValue);
    setStep(DELETE_STEP.CONFIRM);
  };

  return (
    <SectionGrid title="Account Delete">
      {step === DELETE_STEP.ENTER_PASSWORD && (
        <StepEnterPassword onHandleSubmit={handlePasswordSubmit} />
      )}
      {step === DELETE_STEP.CONFIRM && <StepConfirm password={password} />}
    </SectionGrid>
  );
};

export default DeleteStep;
