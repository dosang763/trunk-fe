"use client";

import { useTheme } from "@/hooks/useTheme";
import SmileyHappyBlackIcon from "@/public/icons/smile-dark.svg";
import SmileyHappyIcon from "@/public/icons/smiley-happy.svg";
import UserProfile1BlackIcon from "@/public/icons/user-profile-1-black.svg";
import UserProfile1Icon from "@/public/icons/user-profile-1.svg";
import { getLoginMethodIcon } from "@/utils/methodIconHelper";

import AppButton from "@/components/base/AppButton";
import { KEY_STORAGE } from "@/constants/const";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { Link } from "@/i18n/routing";
import { EUserLoginMethod } from "@/stores/auth/authSlice";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useTranslations } from "next-intl";
import useModal from "@/hooks/useModal";

const Account = () => {
  const t = useTranslations("common");
  const social = localStorage.getItem(KEY_STORAGE.SOCIAL) as EUserLoginMethod;

  const dispatch = useAppDispatch();
  const { isAuth, profile, loginInfo } = useAuth();
  const { openModal } = useModal();
  const isLoginGoogle =
    isAuth &&
    (loginInfo?.method === EUserLoginMethod.GOOGLE ||
      social === EUserLoginMethod.GOOGLE);
  const { setIsExpandQuickPanel } = useAccessibility();
  const { isDarkMode } = useTheme();
  const [isMobile] = useWindowResizeMobile(400);
  const handleOpenLoginModal = () => {
    // if (loginInfo?.email) {
    //   openModal({
    //     type: "popup/welcome-back-login",
    //   });
    // } else {
    //   dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    // }
    dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    setIsExpandQuickPanel();
  };

  const renderUserIcon = () => {
    if (!isAuth) {
      return isDarkMode ? <SmileyHappyBlackIcon /> : <SmileyHappyIcon />;
    }

    return getLoginMethodIcon(social, isDarkMode);
  };

  return (
    <div className="flex flex-row items-center justify-between gap-3">
      <div className="flex flex-row items-center gap-3">
        <div className="border border-secondary/30 dark:border-neutral-gray8/30 rounded-[10px] p-2.5">
          {renderUserIcon()}
        </div>
        {isAuth ? (
          <div className="flex flex-col">
            <Link
              href="/my/manage-account?tab=account"
              passHref
              onClick={() => setIsExpandQuickPanel()}
            >
              <div className="text-sm font-bold text-black dark:text-white">
                {profile?.email}
              </div>
            </Link>
            {isLoginGoogle && (
              <div className="text-secondary/60 text-sm leading-[130%] font-medium dark:text-neutral-gray8/60">
                {t("my-profile.google-account")}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col">
            <div className="text-sm font-bold text-primary2 dark:text-white">
              {t("my-profile.no-account")}
            </div>
            <div className="text-secondary/60 text-sm leading-[130%] font-medium dark:text-neutral-gray8/60">
              {t("my-profile.no-account-description")}
            </div>
          </div>
        )}
      </div>
      {isAuth ? null : (
        <AppButton
          variant="outlined"
          color="tertiary"
          size="s"
          className="rounded-[10px]"
          onClick={handleOpenLoginModal}
        >
          {t("my-profile.login")}
        </AppButton>
      )}
    </div>
  );
};

export default Account;
