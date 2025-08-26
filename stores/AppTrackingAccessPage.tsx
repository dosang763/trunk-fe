"use client";
import { useEffect } from "react";
import { AuthService } from "./auth/AuthService";
import { useLocale } from "next-intl";

const AppTrackingAccessPage = () => {
  const locale = useLocale();
  useEffect(() => {
    const tracking = async () => {
      await AuthService.trackingAccessPage({
        language: locale,
      });
    };
    tracking();
  }, []);

  return <></>;
};

export default AppTrackingAccessPage;
