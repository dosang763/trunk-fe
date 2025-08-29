"use client";

import AppLoading from "@/components/common/AppLoading";
import { KEY_STORAGE } from "@/constants/const";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useModalQueue } from "@/hooks/useModalQueue";
import { injectStore } from "@/services/AxiosSetup";
import { useParams, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { getCookie, setCookieToServer } from "./actions";
import AppCheckLoginBySNS from "./AppCheckLoginBySNS";
import AppCookieSettings from "./AppCookieSettings";
import AppNotificationIndividual from "./AppNotificationIndividual";
import AppResetPassword from "./AppResetPassword";
import AppTheme from "./AppTheme";
import AppTrackingAccessPage from "./AppTrackingAccessPage";
import AppWelcomeBackLogin from "./AppWelcomeBackLogin";
import { authAsyncActions } from "./auth/authSlice";
import { useAppDispatch, useAppSelector } from "./hook";
import { store } from "./store";

injectStore(store);
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const params = useParams();
  const lang = params?.locale;
  const searchParams = useSearchParams();
  const modalState = useModal();
  const { getProfile } = useAuth();
  const { isLoading, getLanguageSupportList } = useAccessibility();
  const modalQueue = useModalQueue(modalState.queue);
  const [isAppReady, setIsAppReady] = useState(true);
  const authState = useAppSelector((state) => state.auth);

  const dispatch = useAppDispatch();
  const { profile } = authState;

  useEffect(() => {
    setIsAppReady(true);
  }, []);

  useEffect(() => {
    if (
      profile &&
      lang &&
      profile.language.toLocaleLowerCase() !== lang.toLocaleString() &&
      authState.isAuth
    ) {
      dispatch(authAsyncActions.getProfileWithLang(lang));
      setCookieToServer(KEY_STORAGE.LOCALE, lang.toLocaleString());
    }
  }, [profile, lang]);

  useEffect(() => {
    getLanguageSupportList();
    getProfile();
  }, [getProfile, getLanguageSupportList]);

  const handleRef = useCallback(async () => {
    const ref = searchParams.get("ref");
    const defaultRef = "default_ref";

    // Get current ref from localStorage (client-side)
    const currentLocalRef =
      typeof window !== "undefined" ? localStorage.getItem("ref") : null;

    // Get current ref from server cookies (server-side)
    let currentServerRef = "";
    try {
      const serverRef = await getCookie(KEY_STORAGE.REF);
      currentServerRef = serverRef?.value || "";
    } catch (error) {
      console.log("Failed to get server cookie:", error);
    }

    let refToSet;

    if (ref) {
      // If there is a ref on the URL, always use it (highest priority)
      refToSet = ref;
    } else if (currentLocalRef && currentLocalRef !== "default_ref") {
      // If no URL ref but localStorage has a valid ref, use it
      refToSet = currentLocalRef;
    } else if (currentServerRef && currentServerRef !== "default_ref") {
      // If no localStorage ref but server cookie has a valid ref, use it
      refToSet = currentServerRef;
    } else {
      // If neither exists, use default
      refToSet = defaultRef;
    }

    // Always update localStorage and cookies when ref changes
    // Update localStorage first for immediate use in axios interceptors
    if (typeof window !== "undefined") {
      localStorage.setItem("ref", refToSet);
      console.log("Updated localStorage ref to:", refToSet);
    }
    // Then update server cookies
    await setCookieToServer(KEY_STORAGE.REF, refToSet);
  }, [searchParams]);

  useEffect(() => {
    handleRef();
  }, [handleRef]);

  // Additional effect to immediately update localStorage when URL changes
  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref && typeof window !== "undefined") {
      // Immediately update localStorage for instant use in axios interceptors
      localStorage.setItem("ref", ref);
      console.log("Immediately updated localStorage ref to:", ref);
    }
  }, [searchParams]);

  // Render static version during SSR and hydration
  if (!isAppReady) return null;

  // Render interactive version after hydration
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={15_000}
        hideProgressBar
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        closeButton={false}
        pauseOnHover
        theme="dark"
        className="px-4 lg:px-0"
      />
      <AppTheme />
      {modalQueue}
      {children}
      <AppResetPassword />
      <AppWelcomeBackLogin />
      <AppCookieSettings />
      <AppNotificationIndividual />
      <AppTrackingAccessPage />
      <AppCheckLoginBySNS />
      <AppLoading open={isLoading} className="backdrop-brightness-50" />
    </>
  );
};
