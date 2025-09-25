"use client";

import AppModal from "@/components/base/AppModal";
import CompactSubscription from "@/components/pages/subscription/CompactSubscription";
import useSubscription from "@/hooks/useSubscription";
import { useEffect } from "react";

export interface ICompactSubscriptionModalProps {
  container: HTMLElement;
}

const CompactSubscriptionModal = ({ container }: ICompactSubscriptionModalProps) => {
  const { getAllSubscription, resetSubsccriptionPlan } = useSubscription();

  useEffect(() => {
    getAllSubscription();
    return () => {
      resetSubsccriptionPlan();
    };
  }, [getAllSubscription, resetSubsccriptionPlan]);

  return (
    <AppModal
      container={container}
      className="!w-[460px] !min-w-[460px] !max-w-[460px] !h-[507px] !max-h-[507px] !m-0 !rounded-[20px] !p-0"
      classNameClose="bg-white dark:bg-gray-800"
    >
      <div className="w-full h-full dark:bg-primary2 bg-white">
        <CompactSubscription />
      </div>
    </AppModal>
  );
};

export default CompactSubscriptionModal;
