"use client";

import AppModal from "@/components/base/AppModal";
import CompactSubscription from "@/components/pages/subscription/CompactSubscription";
import useSubscription from "@/hooks/useSubscription";
import { useEffect } from "react";

export interface ICompactSubscriptionModalProps {
  container: HTMLElement;
  propsState: {
    onCloseHandler?: () => void;
  };
}

const CompactSubscriptionModal = ({
  container,
  propsState,
}: ICompactSubscriptionModalProps) => {
  const { getAllSubscription, resetSubsccriptionPlan } = useSubscription();

  useEffect(() => {
    getAllSubscription();
    return () => {
      resetSubsccriptionPlan();
    };
  }, [getAllSubscription, resetSubsccriptionPlan]);

  return (
    <AppModal onCloseHandler={propsState.onCloseHandler} container={container} className="!w-[460px]">
      <div className="w-full h-full dark:bg-primary2 bg-white">
        <CompactSubscription />
      </div>
    </AppModal>
  );
};

export default CompactSubscriptionModal;
