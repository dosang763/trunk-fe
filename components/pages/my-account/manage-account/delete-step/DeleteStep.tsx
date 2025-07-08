"use client";

import { DELETE_STEP } from "@/constants/enum";
import { useState } from "react";
import StepEnterPassword from "./StepEnterPassword";
import StepConfirm from "./StepConfirm";
import SectionGrid from "../../components/SectionGrid";

const DeleteStep = () => {
  const [step, setStep] = useState<DELETE_STEP>(DELETE_STEP.ENTER_PASSWORD);
  return (
    <SectionGrid title="Account Delete">
      {step === DELETE_STEP.ENTER_PASSWORD && (
        <StepEnterPassword
          onHandleSubmit={() => setStep(DELETE_STEP.CONFIRM)}
        />
      )}
      {step === DELETE_STEP.CONFIRM && <StepConfirm />}
    </SectionGrid>
  );
};

export default DeleteStep;
