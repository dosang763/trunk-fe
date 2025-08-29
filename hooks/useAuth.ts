"use client";

import {
  authActions,
  authAsyncActions,
  LoginInfo,
} from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useCallback } from "react";
import { store } from "@/stores/store";

const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const { isAuth, profile, loginInfo } = authState;

  const mySubscriptionPlan =
    isAuth && profile?.subscriptions?.[0]
      ? profile?.subscriptions?.[0]?.subscriptionPlan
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

  const getPeriodSubscription = useCallback((durationDays: number) => {
    const periodType = durationDays < 30 ? "D" : "M";
    const period = durationDays < 30 ? durationDays : durationDays / 30;
    return `${period} ${periodType === "D" ? "day" : "month"}${
      period > 1 ? "s" : ""
    }`;
  }, []);
  const setLoginInfo = useCallback(
    (data: Partial<LoginInfo> | null) => {
      // Get current state from store to avoid stale closure issues
      const currentState = store.getState().auth;
      dispatch(
        authActions.setLoginInfo({ ...currentState.loginInfo, ...data })
      );
    },
    [dispatch]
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
