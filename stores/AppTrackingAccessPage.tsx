"use client";
import { useEffect } from "react";
import { AuthService } from "./auth/AuthService";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";

const AppTrackingAccessPage = () => {
  const locale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    const tracking = async () => {
      await AuthService.trackingAccessPage({
        language: locale,
      });
    };
    tracking();
  }, [pathname, locale]);

  return <></>;
};

export default AppTrackingAccessPage;
