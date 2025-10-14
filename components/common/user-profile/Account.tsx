"use client";

import SmileyHappyIcon from "@/public/icons/smiley-happy.svg";
import SmileyHappyBlackIcon from "@/public/icons/smile-dark.svg";
import GoogleIcon from "@/public/icons/google.svg";
import UserProfile1BlackIcon from "@/public/icons/user-profile-1-black.svg";
import { useTheme } from "@/hooks/useTheme";
import UserProfile1Icon from "@/public/icons/user-profile-1.svg";

import AppButton from "@/components/base/AppButton";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { Link } from "@/i18n/routing";
import useAccessibility from "@/hooks/useAccessibility";
import { useTranslations } from "next-intl";
import { JSX } from "react";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import classNames from "classnames";

const Account = () => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { isAuth, profile, loginInfo } = useAppSelector((state) => state.auth);
  const isLoginGoogle =
    isAuth &&
    profile?.loginWithSocial != null &&
    profile?.loginWithSocial === "google";
  const { setIsExpandQuickPanel } = useAccessibility();
  const { isDarkMode } = useTheme();
  const [isMobile] = useWindowResizeMobile(400);
  const handleOpenLoginModal = () => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    setIsExpandQuickPanel();
  };
  const socialIconMap: Record<string, JSX.Element> = {
    email: isDarkMode ? <UserProfile1Icon /> : <UserProfile1BlackIcon />,
    google: <GoogleIcon />,
  };
  const renderUserIcon = () => {
    if (!isAuth) {
      return isDarkMode ? <SmileyHappyBlackIcon /> : <SmileyHappyIcon />;
    }

    return profile?.loginWithSocial ? (
      socialIconMap[profile.loginWithSocial] ??
        (isDarkMode ? <UserProfile1Icon /> : <UserProfile1BlackIcon />)
    ) : isDarkMode ? (
      <UserProfile1Icon />
    ) : (
      <UserProfile1BlackIcon />
    );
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
              href="/my-account"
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
