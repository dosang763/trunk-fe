"use client";

import {
  authActions,
  authAsyncActions,
  LoginInfo,
} from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useCallback } from "react";

const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const { isAuth, profile, loginInfo } = authState;

  const mySubscriptionPlan =
    isAuth && profile?.myPlan?.status === "active"
      ? profile?.myPlan?.subscriptionPlan
      : null;

  const getProfile = useCallback(async () => {
    if (!authState.isAuth) return;
    dispatch(authAsyncActions.getProfile());
  }, [authState.isAuth, dispatch]);
  const getProfileWithLang = useCallback(
    async (lang: string) => {
      if (!authState.isAuth) return;
      dispatch(authAsyncActions.getProfileWithLang(lang));
    },
    [authState.isAuth, dispatch]
  );

  const updateLang = useCallback(
    async (lang: string) => {
      if (!authState.isAuth) return;
      // await setCookieToServer(KEY_STORAGE.LOCALE, lang);
      dispatch(authAsyncActions.getProfileWithLang(lang));
    },
    [authState.isAuth, dispatch]
  );

  const getPeriodSubscription = useCallback((durationDays?: number) => {
    if (!durationDays || Number.isNaN(durationDays)) return "";
    const periodType = durationDays < 30 ? "D" : "M";
    const period = durationDays < 30 ? durationDays : durationDays / 30;
    return `${period} ${periodType === "D" ? "day" : "month"}${
      period > 1 ? "s" : ""
    }`;
  }, []);
  const setLoginInfo = useCallback(
    (data: Partial<LoginInfo> | null) => {
      dispatch(authActions.setLoginInfo({ ...loginInfo, ...data }));
    },
    [dispatch, loginInfo]
  );

  const setToken = useCallback(
    (token: string) => {
      dispatch(authActions.setToken(token));
    },
    [dispatch]
  );

  return {
    ...authState,
    mySubscriptionPlan,
    getProfile,
    getProfileWithLang,
    getPeriodSubscription,
    setLoginInfo,
    setToken,
    updateLang,
  };
};

export default useAuth;
