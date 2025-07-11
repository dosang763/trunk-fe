"use client";

import { useModalQueue } from "@/hooks/useModalQueue";
import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { useAppSelector } from "./hook";
import AppLoading from "@/components/common/AppLoading";
import { injectStore } from "@/services/AxiosSetup";
import { store } from "./store";
import AppResetPassword from "./AppResetPassword";

injectStore(store);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const modalState = useAppSelector((state) => state.modal);
  const { isLoading } = useAppSelector((state) => state.accessibility);

  const modalQueue = useModalQueue(modalState.queue);
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    setIsAppReady(true);
  }, [setIsAppReady]);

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
      {modalQueue}
      {children}
      <AppResetPassword />
      <AppLoading open={isLoading} className="backdrop-brightness-50" />
    </>
  );
};
