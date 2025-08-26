"use client";

import { KEY_STORAGE } from "@/constants/const";
import { setCookieToServer } from "@/stores/actions";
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
  const { isAuth, profile, loginInfo, token } = authState;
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
  // const updateCurrentLocaleUser = async () => {
  //   if (token) {
  //     const apiRequest = new Request(
  //       `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
  //       {
  //         method: "GET",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );
  //     const apiResponse = await fetch(apiRequest);
  //     const apiData = await apiResponse.json();
  //     await setCookieToServer(KEY_STORAGE.LOCALE, apiData.data.language);
  //   }
  // };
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
