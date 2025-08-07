import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../hook";
import { cookieSettingsActions } from "./cookieSettingsSlice";

const useCookieSettings = () => {
  const dispatch = useAppDispatch();
  const cookieSettingsState = useAppSelector((state) => state.cookieSettings);

  const setIsAnalyticalCookies = useCallback(
    (data: boolean) => {
      dispatch(cookieSettingsActions.setIsAnalyticalCookies(data));
    },
    [dispatch]
  );
  const setIsFunctionalCookies = useCallback(
    (data: boolean) => {
      dispatch(cookieSettingsActions.setIsFunctionalCookies(data));
    },
    [dispatch]
  );
  const setIsFirstVisit = useCallback(
    (data: boolean) => {
      dispatch(cookieSettingsActions.setIsFirstVisit(data));
    },
    [dispatch]
  );
  return {
    ...cookieSettingsState,
    setIsAnalyticalCookies,
    setIsFunctionalCookies,
    setIsFirstVisit,
  };
};

export default useCookieSettings;
