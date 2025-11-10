import Bell24Icon from "@/public/icons/bell24.svg";
import Moon24Icon from "@/public/icons/moon24.svg";

import MenuItem from "./MenuItem";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { IFilterOption } from "../modals/FilterOptionByModal";
import useAccessibility from "@/hooks/useAccessibility";
import { ThemeMode } from "@/constants/enum";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

const themeList: IFilterOption[] = [
  {
    id: 1,
    label: "Light",
    value: "light",
    name: "theme",
  },
  {
    id: 2,
    label: "Dark",
    value: "dark",
    name: "theme",
  },
  {
    id: 3,
    label: "System Theme",
    value: "system",
    name: "theme",
  },
];

const AccessibilityMore = () => {
  const t = useTranslations("common");

  const dispatch = useAppDispatch();
  const { setIsExpandQuickPanel, setThemeMode } = useAccessibility();
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const onHandleClickTheme = () => {
    setIsExpandQuickPanel();
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/filter-option-by",
        propsState: {
          title: "Theme",
          list: themeList.map((s) => ({
            ...s,
            label: t(`theme.${s.value}`),
          })),
          defaultChecked: accessibilityState.theme,
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: (value: string) => {
            console.log("Theme modal confirmed with value:", value);
            dispatch(modalSliceActions.shiftFromQueue());
            setThemeMode(value as ThemeMode);
          },
        },
      })
    );
  };

  return (
    <div className="flex flex-col gap-2.5 mb-5">
      <Link href="/help" passHref onClick={() => setIsExpandQuickPanel()}>
        <MenuItem
          title={t("my-profile.notification")}
          icon={<Bell24Icon className="dark:text-white" />}
        />
      </Link>
      {/* <MenuItem
        title={t("my-profile.theme")}
        icon={<Moon24Icon className="dark:text-white" />}
        onHandleClick={onHandleClickTheme}
      /> */}
    </div>
  );
};

export default AccessibilityMore;
