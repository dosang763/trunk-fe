"use client";

import { useAppSelector } from "@/stores/hook";
import MyPlan from "./MyPlan";
import PaymentHistory from "./PaymentHistory";
import SubscriptionEmpty from "./SubscriptionEmpty";
import useSubscription from "@/hooks/useSubscription";
import { useEffect } from "react";
const ManageSubscription = () => {
  const { isAuth } = useAppSelector((state) => state.auth);
  const { historySubscriptions, getPaymentHistory } = useSubscription();

  useEffect(() => {
    if (!isAuth) return;
    getPaymentHistory();
  }, [getPaymentHistory, isAuth]);

  const isHasSubscription = historySubscriptions.length > 0;
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 pb-[100px] sm:pt-[30px] flex flex-col gap-5">
      {isHasSubscription ? (
        <>
          <MyPlan />
          <PaymentHistory />
        </>
      ) : (
        <SubscriptionEmpty />
      )}
    </div>
  );
};

export default ManageSubscription;
