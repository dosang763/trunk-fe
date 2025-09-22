"use client";

import useAuth from "@/hooks/useAuth";
import MyPlan from "./MyPlan";
import PaymentHistory from "./PaymentHistory";
import SubscriptionEmpty from "./SubscriptionEmpty";
// import { useAppSelector } from "@/stores/hook";

const ManageSubscription = () => {
  const { mySubscriptionPlan } = useAuth();

  // const { isActiveMyPlan } = useAppSelector((state) => state.auth);
  const isHasSubscription = !!mySubscriptionPlan;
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
