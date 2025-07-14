"use client";

import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useCallback } from "react";

const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const { isAuth, profile } = authState;
  const mySubscriptionPlan =
    isAuth && profile?.subscriptions?.[0]
      ? profile?.subscriptions?.[0]?.subscriptionPlan
      : null;

  const getProfile = useCallback(async () => {
    if (!authState.isAuth) return;
    dispatch(authAsyncActions.getProfile());
  }, [authState.isAuth, dispatch]);

  const getPeriodSubscription = useCallback((durationDays: number) => {
    const periodType = durationDays < 30 ? "D" : "M";
    const period = durationDays < 30 ? durationDays : durationDays / 30;
    return `${period} ${periodType === "D" ? "day" : "month"}${
      period > 1 ? "s" : ""
    }`;
  }, []);

  return {
    ...authState,
    mySubscriptionPlan,
    getProfile,
    getPeriodSubscription,
  };
};

export default useAuth;
