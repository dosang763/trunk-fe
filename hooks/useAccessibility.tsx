import { IFilterOption } from "@/components/common/modals/FilterOptionByModal";
import { SettingGroup, STATUS, ThemeMode } from "@/constants/enum";
import { usePathname } from "@/i18n/routing";
import {
  accessibilityActions,
  accessibilityAsyncActions,
} from "@/stores/accessibility/accessibilitySlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { themeLocalStorage } from "@/stores/storageManager";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect } from "react";
import useAuth from "./useAuth";

const useAccessibility = () => {
  const pathname = usePathname();
  const localeI18n = useLocale();
  const dispatch = useAppDispatch();
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const { languageDisplayList } = accessibilityState;
  const { updateLang } = useAuth();
  const t = useTranslations("common");

  const languageName = languageDisplayList.find(
    (i) => i.code.toLowerCase().replace(/_/g, "-") === localeI18n
  )?.label;
  const languageCurrency = languageDisplayList
    .find((i) => i.code.toLowerCase().replace(/_/g, "-") === localeI18n)
    ?.currency?.toUpperCase();

  useEffect(() => {
    if (!languageName && languageDisplayList.length > 1) {
      updateLang("en");
      window.location.href = `/${"en"}/${pathname}${window.location.search}`;
    }
  }, [languageName, languageDisplayList.length]);

  // Function to get browser's color scheme preference
  const getBrowserTheme = () => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? ThemeMode.DARK
        : ThemeMode.LIGHT;
    }
    return ThemeMode.LIGHT;
  };

  // Function to apply theme based on current setting
  const applyTheme = useCallback((theme: ThemeMode) => {
    let actualTheme = theme;

    if (theme === ThemeMode.SYSTEM) {
      actualTheme = getBrowserTheme();
    }

    if (actualTheme === ThemeMode.LIGHT) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const setIsExpandQuickPanel = useCallback(
    (data?: boolean) => {
      dispatch(accessibilityActions.setIsExpandQuickPanel(data));
    },
    [dispatch]
  );

  const openModalLocale = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/filter-option-by",
        propsState: {
          title: t("language"),
          list: languageDisplayList.map((i, index) => ({
            id: i.id,
            value: i.code.toLowerCase().replace(/_/g, "-"),
            label: i.label,
          })) as IFilterOption[],
          checked: localeI18n,
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: async (value: string) => {
            dispatch(modalSliceActions.shiftFromQueue());
            if (localeI18n === value) return;
            await updateLang(value); //update language in profile
            window.location.href = `/${value}/${pathname}${window.location.search}`;
          },
        },
      })
    );
  }, [dispatch, localeI18n, pathname, languageDisplayList]);

  const setThemeMode = useCallback(
    (theme: ThemeMode) => {
      themeLocalStorage.set(theme);
      dispatch(accessibilityActions.setTheme(theme));
      applyTheme(theme);
    },
    [dispatch, applyTheme]
  );

  const toggleThemeMode = useCallback(() => {
    const savedTheme = themeLocalStorage.get();
    if (savedTheme === ThemeMode.LIGHT) {
      setThemeMode(ThemeMode.DARK);
    } else if (savedTheme === ThemeMode.DARK) {
      setThemeMode(ThemeMode.SYSTEM);
    } else {
      setThemeMode(ThemeMode.LIGHT);
    }
  }, [setThemeMode]);
  const getLanguageSupportList = useCallback(async () => {
    return dispatch(
      accessibilityAsyncActions.getlanguageSupportList({
        group: SettingGroup.LANGUAGE,
        status: STATUS.ACTIVE,
      })
    ).unwrap();
  }, [dispatch]);

  // Listen for browser theme changes when system theme is selected
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleThemeChange = () => {
      const currentTheme = themeLocalStorage.get();
      if (currentTheme === ThemeMode.SYSTEM) {
        applyTheme(ThemeMode.SYSTEM);
      }
    };

    if (typeof window !== "undefined") {
      mediaQuery.addEventListener("change", handleThemeChange);
      return () => mediaQuery.removeEventListener("change", handleThemeChange);
    }
  }, [applyTheme]);

  // Apply theme on mount if it's system theme
  useEffect(() => {
    const savedTheme = themeLocalStorage.get();
    if (savedTheme === ThemeMode.SYSTEM) {
      console.log("Initializing system theme on mount");
      applyTheme(ThemeMode.SYSTEM);
    }
  }, [applyTheme]);

  return {
    ...accessibilityState,
    languageName,
    languageCurrency,
    setIsExpandQuickPanel,
    openModalLocale,
    setThemeMode,
    toggleThemeMode,
    getLanguageSupportList,
  };
};

export default useAccessibility;
