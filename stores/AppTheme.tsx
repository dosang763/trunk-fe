"use client";
import { useEffect } from "react";
import { themeLocalStorage } from "./storageManager";
import { ThemeMode } from "@/constants/enum";
import useAccessibility from "@/hooks/useAccessibility";

const AppTheme = () => {
  const { setThemeMode } = useAccessibility();
  useEffect(() => {
    const savedTheme = themeLocalStorage.get();
    setThemeMode((savedTheme as ThemeMode) ?? ThemeMode.LIGHT);
  }, [setThemeMode]);

  return <></>;
};

export default AppTheme;
