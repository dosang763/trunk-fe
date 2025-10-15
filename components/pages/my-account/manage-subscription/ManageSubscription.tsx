"use client";

import { useAppDispatch, useAppSelector } from "@/stores/hook";
import MyPlan from "./MyPlan";
import PaymentHistory from "./PaymentHistory";
import SubscriptionEmpty from "./SubscriptionEmpty";
import useSubscription from "@/hooks/useSubscription";
import { useEffect } from "react";
import { useListenCancelRefundPayment } from "@/hooks/useListenCancelRefundPayment";
import { IResponsePayment, useListenPaymentCompleted } from "@/hooks/useListenPaymentCompleted";
import useAuth from "@/hooks/useAuth";
import { authAsyncActions } from "@/stores/auth/authSlice";
const ManageSubscription = () => {
  const { isAuth } = useAppSelector((state) => state.auth);
  const { historySubscriptions, getPaymentHistory } = useSubscription();
  const dispatch = useAppDispatch();
  const { profile } = useAuth();

  useEffect(() => {
    if (!isAuth) return;
    getPaymentHistory();
  }, [getPaymentHistory, isAuth]);

  useListenCancelRefundPayment((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      dispatch(authAsyncActions.getProfile());
      getPaymentHistory();
    }
  });

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      dispatch(authAsyncActions.getProfile());
      getPaymentHistory();
    }
  });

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
