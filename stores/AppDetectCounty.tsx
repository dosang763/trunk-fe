"use client";
import { useEffect } from "react";
import { usePathname } from "@/i18n/routing";
import { useAppDispatch } from "@/stores/hook";
import { countryAsyncActions } from "./auth/countrySlice";

const AppDetectCounty = () => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(countryAsyncActions.detectCountry());
  }, [pathname, dispatch]);

  return <></>;
};

export default AppDetectCounty;
