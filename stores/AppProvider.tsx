"use client";

import { useModalQueue } from "@/hooks/useModalQueue";
import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import AppLoading from "@/components/common/AppLoading";
import { injectStore } from "@/services/AxiosSetup";
import { store } from "./store";
import AppResetPassword from "./AppResetPassword";
import useModal from "@/hooks/useModal";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import AppTheme from "./AppTheme";
import AppWelcomeBackLogin from "./AppWelcomeBackLogin";
import AppCookieSettings from "./AppCookieSettings";
import AppNotificationIndividual from "./AppNotificationIndividual";
import AppTrackingAccessPage from "./AppTrackingAccessPage";
import AppCheckLoginBySNS from "./AppCheckLoginBySNS";
import { useLocale } from "next-intl";
import { routing, useRouter } from "@/i18n/routing";

injectStore(store);
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const modalState = useModal();
  const { getProfileWithLang, token } = useAuth();
  const currentLocale = useLocale();
  const router = useRouter();
  const { isLoading, languageDisplayList, getLanguageSupportList } =
    useAccessibility();
  const modalQueue = useModalQueue(modalState.queue);
  const [isAppReady, setIsAppReady] = useState(false);

  const fistLoadLocaleApp = async () => {
    if (token) {
      const apiRequest = new Request(
        `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const apiResponse = await fetch(apiRequest);
      const apiData = await apiResponse.json();
      return apiData.data.language;
    }
  };
  const checkLocaleUser = async () => {
    let userLang = await fistLoadLocaleApp();
    const listResult = await getLanguageSupportList();

    const list = listResult?.map((i: any) => i.key.toLowerCase());
    if (!list.includes(userLang)) {
      userLang = routing.defaultLocale;
    }

    if (userLang && currentLocale !== userLang) {
      console.log(userLang, currentLocale);
      router.replace(`/${userLang}${window.location.pathname}`, {
        locale: userLang,
      });
    } else {
      await getProfileWithLang(userLang);
      setIsAppReady(true);
    }
  };

  useEffect(() => {
    checkLocaleUser();
  }, []);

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
