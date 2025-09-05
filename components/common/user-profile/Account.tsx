"use client";

import SmileyHappyIcon from "@/public/icons/smiley-happy.svg";
import GoogleIcon from "@/public/icons/google.svg";
import UserProfile1BlackIcon from "@/public/icons/user-profile-1-black.svg";
import SmileyHappyDarkIcon from "@/public/icons/smile-happy-dark.svg";
import AppButton from "@/components/base/AppButton";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { Link } from "@/i18n/routing";
import useAccessibility from "@/hooks/useAccessibility";
import { useTranslations } from "next-intl";
import { JSX } from "react";
import { useTheme } from "@/hooks/useTheme";

const Account = () => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { isAuth, profile } = useAppSelector((state) => state.auth);
  const isLoginGoogle =
    isAuth &&
    profile?.loginWithSocial != null &&
    profile?.loginWithSocial === "google";
  const { setIsExpandQuickPanel } = useAccessibility();
  const handleOpenLoginModal = () => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    setIsExpandQuickPanel();
  };
  const socialIconMap: Record<string, JSX.Element> = {
    email: <UserProfile1BlackIcon />,
    google: <GoogleIcon />,
  };
  const { isDarkMode } = useTheme();
  const renderUserIcon = () => {
    if (!isAuth) {
      return isDarkMode ? <SmileyHappyDarkIcon /> : <SmileyHappyIcon />;
    }

    return profile?.loginWithSocial ? (
      socialIconMap[profile.loginWithSocial] ?? <UserProfile1BlackIcon />
    ) : (
      <UserProfile1BlackIcon />
    );
  };

  return (
    <div className="flex flex-row items-center gap-3">
      <div>{renderUserIcon()}</div>
      {isAuth ? (
        <div className="flex flex-col">
          <Link
            href="/my-account"
            passHref
            onClick={() => setIsExpandQuickPanel()}
          >
            <div className="text-sm font-bold text-primary2 dark:text-white">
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
