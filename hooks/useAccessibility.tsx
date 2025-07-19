import { languageList } from "@/constants/const";
import { ThemeMode } from "@/constants/enum";
import { usePathname } from "@/i18n/routing";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { themeLocalStorage } from "@/stores/storageManager";
import { useLocale } from "next-intl";
import { useCallback } from "react";

const useAccessibility = () => {
  const pathname = usePathname();
  const localeI18n = useLocale();
  const dispatch = useAppDispatch();
  const accessibilityState = useAppSelector((state) => state.accessibility);
  console.log(accessibilityState);

  const languageName = languageList.find((i) => i.value === localeI18n)?.label;
  const languageCurrency = languageList
    .find((i) => i.value === localeI18n)
    ?.currency?.toUpperCase();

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
          title: "Sort By",
          list: languageList,
          checked: localeI18n,
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: (value: string) => {
            dispatch(modalSliceActions.shiftFromQueue());
            if (localeI18n === value) return;
            window.location.href = `/${value}/${pathname}${window.location.search}`;
          },
        },
      })
    );
  }, [dispatch, localeI18n, pathname]);
  const setThemeMode = useCallback(
    (theme: ThemeMode) => {
      if (theme === ThemeMode.LIGHT) {
        document.documentElement.classList.remove("dark");
        themeLocalStorage.set(ThemeMode.LIGHT);
      } else {
        document.documentElement.classList.add("dark");
        themeLocalStorage.set(ThemeMode.DARK);
      }
      dispatch(accessibilityActions.setTheme(theme));
    },
    [dispatch]
  );
  const toggleThemeMode = useCallback(() => {
    const savedTheme = themeLocalStorage.get();
    if (savedTheme === ThemeMode.DARK) {
      document.documentElement.classList.remove("dark");
      themeLocalStorage.set(ThemeMode.LIGHT);
      dispatch(accessibilityActions.setTheme(ThemeMode.LIGHT));
    } else {
      document.documentElement.classList.add("dark");
      themeLocalStorage.set(ThemeMode.DARK);
      dispatch(accessibilityActions.setTheme(ThemeMode.DARK));
    }
  }, [dispatch]);
  return {
    ...accessibilityState,
    languageName,
    languageCurrency,
    setIsExpandQuickPanel,
    openModalLocale,
    setThemeMode,
    toggleThemeMode,
  };
};

export default useAccessibility;
