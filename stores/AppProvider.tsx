"use client";

import AppLoading from "@/components/common/AppLoading";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useModalQueue } from "@/hooks/useModalQueue";
import { injectStore } from "@/services/AxiosSetup";
import { KEY_STORAGE } from "@/constants/const";
import { getCookie, setCookieToServer } from "./actions";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import AppCheckLoginBySNS from "./AppCheckLoginBySNS";
import AppCookieSettings from "./AppCookieSettings";
import AppNotificationIndividual from "./AppNotificationIndividual";
import AppResetPassword from "./AppResetPassword";
import AppTheme from "./AppTheme";
import AppTrackingAccessPage from "./AppTrackingAccessPage";
import AppWelcomeBackLogin from "./AppWelcomeBackLogin";
import { store } from "./store";

injectStore(store);
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const searchParams = useSearchParams();
  const modalState = useModal();
  const { getProfile } = useAuth();
  const { isLoading, getLanguageSupportList } = useAccessibility();
  const modalQueue = useModalQueue(modalState.queue);
  const [isAppReady, setIsAppReady] = useState(true);

  useEffect(() => {
    setIsAppReady(true);
  }, []);

  // const fistLoadLocaleApp = async () => {
  //   const apiRequest = new Request(
  //     `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
  //     {
  //       method: "GET",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     }
  //   );
  //   const apiResponse = await fetch(apiRequest);
  //   const apiData = await apiResponse.json();
  //   return apiData.data.language;
  // };
  // const checkLocaleUser = async () => {
  //   const listResult = await getLanguageSupportList();
  //   let userLang = await fistLoadLocaleApp();
  //   const list = listResult?.map((i: any) => i.key.toLowerCase());
  //   if (userLang && !list.includes(userLang)) {
  //     userLang = routing.defaultLocale;
  //   }

  //   if (userLang && currentLocale !== userLang) {
  //     router.replace(`/${userLang}${window.location.pathname}`, {
  //       locale: userLang,
  //     });
  //   } else {
  //     await getProfileWithLang(userLang);
  //     setIsAppReady(true);
  //   }
  // };

  // useEffect(() => {
  //   getLanguageSupportList();
  //   if (token) {
  //     checkLocaleUser();
  //   } else {
  //     setIsAppReady(true);
  //   }
  // }, [token]);

  useEffect(() => {
    getLanguageSupportList();
    getProfile();
  }, [getProfile, getLanguageSupportList]);

  useEffect(() => {
    const handleRef = async () => {
      const ref = searchParams.get("ref");
      const defaultRef = "default_ref";

      const currentRef = (await getCookie(KEY_STORAGE.REF))?.value || "";

      let refToSet;

      if (ref) {
        // If there is a ref on the URL, get it from the URL
        refToSet = ref;
      } else if (currentRef) {
        // If there is no ref on the URL but it is in the cookie, get it from the cookie
        refToSet = currentRef;
      } else {
        // If neither URL nor cookie exists, take default
        refToSet = defaultRef;
      }

      if (refToSet !== currentRef) {
        localStorage.setItem(KEY_STORAGE.REF, refToSet);

        await setCookieToServer(KEY_STORAGE.REF, refToSet);
      }
    };

    handleRef();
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
