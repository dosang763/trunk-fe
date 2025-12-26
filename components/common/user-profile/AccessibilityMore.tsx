import Bell24Icon from "@/public/icons/bell24.svg";
import NotificationSquare01Icon from "@/public/icons/notification-square-01.svg";
import Moon24Icon from "@/public/icons/moon24.svg";
import Faq24Icon from "@/public/icons/faq24.svg";

import MenuItem from "./MenuItem";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { IFilterOption } from "../modals/FilterOptionByModal";
import useAccessibility from "@/hooks/useAccessibility";
import { ThemeMode } from "@/constants/enum";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import useQuestionAnswer from "@/stores/question-answer/useQuestionAnswer";
import useNotifications from "@/stores/notifications/useNotifications";
import useModal from "@/hooks/useModal";
import useAuth from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { tabList } from "@/components/pages/help/helper";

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
  const { hasUnread } = useQuestionAnswer();
  const { isNewNotification } = useNotifications();

  const dispatch = useAppDispatch();
  const { setIsExpandQuickPanel, setThemeMode } = useAccessibility();
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const { openModal } = useModal();
  const { isAuth, token } = useAuth();
  const router = useRouter();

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
            dispatch(modalSliceActions.shiftFromQueue());
            setThemeMode(value as ThemeMode);
          },
        },
      })
    );
  };

  const onHandleClickQuestionAnswer = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsExpandQuickPanel();

    if (!isAuth || !token) {
      openModal({
        type: "popup/login",
        propsState: {
          onConfirmHandler: () => {
            router.push(`/help/${tabList[2].value}?id=question-answer`);
          },
        },
      });
    } else {
      router.push(`/help/${tabList[2].value}?id=question-answer`);
    }
  };

  return (
    <div className="flex flex-col gap-2.5 ">
      <Link
        href={`/help/${tabList[1].value}`}
        passHref
        onClick={() => setIsExpandQuickPanel()}
      >
        <MenuItem
          title={t("help.faq")}
          icon={<Faq24Icon className="dark:text-white" />}
        />
      </Link>
      <div
        className="relative cursor-pointer"
        onClick={onHandleClickQuestionAnswer}
      >
        <MenuItem
          title={t("help.question-answer")}
          icon={<NotificationSquare01Icon className="dark:text-white" />}
        >
          {hasUnread && (
            <span className=" -right-2.5 w-5 h-5 bg-primary rounded-full text-white! font-extrabold text-tiny flex justify-center items-center">
              N
            </span>
          )}
        </MenuItem>
      </div>
      <Link
        href={`/help/${tabList[0].value}`}
        passHref
        onClick={() => setIsExpandQuickPanel()}
      >
        <MenuItem
          title={t("notifications.title")}
          icon={<Bell24Icon className="dark:text-white" />}
        >
          {isNewNotification && (
            <span className=" -right-2.5 w-5 h-5 bg-primary rounded-full text-white! font-extrabold text-tiny flex justify-center items-center">
              N
            </span>
          )}
        </MenuItem>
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
