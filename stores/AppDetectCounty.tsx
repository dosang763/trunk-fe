"use client";
import { useEffect } from "react";
import { AuthService } from "./auth/AuthService";
import { usePathname } from "@/i18n/routing";

const AppDetectCounty = () => {
  const pathname = usePathname();

  useEffect(() => {
    const detectCountry = async () => {
      await AuthService.detectCountry();
    };
    detectCountry();
  }, [pathname]);

  return <></>;
};

export default AppDetectCounty;
