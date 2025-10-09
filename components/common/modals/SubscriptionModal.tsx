"use client";

import AppModal from "@/components/base/AppModal";
import Subscription from "@/components/pages/subscription/Subscription";
import useSubscription from "@/hooks/useSubscription";
import { useEffect } from "react";

export interface ISubscriptionModalProps {
  container: HTMLElement;
}

const SubscriptionModal = ({ container }: ISubscriptionModalProps) => {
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
      className="!w-[90vw] lg:!w-[100vw] !h-[calc(100vh-120px)] lg:!h-[100vh] !max-h-[100vh] !m-0 lg:!rounded-none !p-0"
      classNameClose="bg-white top-[30px] md:top-[10px] !right-5 md:right-[10px]"
    >
      <div className="w-full h-full dark:bg-primary2 bg-white pt-[30px] md:pt-0">
        <Subscription />
      </div>
    </AppModal>
  );
};

export default SubscriptionModal;
