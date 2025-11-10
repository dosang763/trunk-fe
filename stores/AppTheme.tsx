"use client";
import { useEffect } from "react";
import { themeLocalStorage } from "./storageManager";
import { ThemeMode } from "@/constants/enum";
import useAccessibility from "@/hooks/useAccessibility";

const AppTheme = () => {
  const { setThemeMode } = useAccessibility();

  useEffect(() => {
    const savedTheme = themeLocalStorage.get();
    setThemeMode(ThemeMode.DARK);
    // if (
    //   savedTheme &&
    //   (savedTheme === ThemeMode.LIGHT ||
    //     savedTheme === ThemeMode.DARK ||
    //     savedTheme === ThemeMode.SYSTEM)
    // ) {
    //   setThemeMode(savedTheme as ThemeMode);
    // } else {
    //   // Default to dark theme if no theme is saved
    //   setThemeMode(ThemeMode.DARK);
    // }
  }, [setThemeMode]);

  return <></>;
};

export default AppTheme;
