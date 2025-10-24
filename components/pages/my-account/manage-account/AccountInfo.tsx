"use client";

import AppInput from "@/components/base/AppInput";
import { KEY_STORAGE } from "@/constants/const";
import useAuth from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { EUserLoginMethod } from "@/stores/auth/authSlice";
import { getLoginMethodIcon } from "@/utils/methodIconHelper";
import { useTranslations } from "next-intl";
import SectionGrid from "../components/SectionGrid";
import ChangePassword from "./ChangePassword";

const AccountInfo = () => {
  const t = useTranslations("common");
  const { profile } = useAuth();
  const { isDarkMode } = useTheme();
  const social = localStorage.getItem(KEY_STORAGE.SOCIAL) as EUserLoginMethod;

  const isSNS = social && social !== EUserLoginMethod.NORMAL;

  const getSocialDisplayText = () => {
    switch (social) {
      case EUserLoginMethod.GOOGLE:
        return t("manage-account.google");
      case EUserLoginMethod.FACEBOOK:
        return t("manage-account.social.facebook");
      case EUserLoginMethod.TWITTER:
        return t("manage-account.social.twitter");
      case EUserLoginMethod.APPLE:
        return t("manage-account.social.apple");

      default:
        return t("manage-account.email");
    }
  };

  return (
    <>
      <SectionGrid title={t("manage-account.connected-account")}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 flex-1">
          <div className="text-base font-medium w-[200px] dark:text-white">
            <div className="flex items-center gap-2">
              {getLoginMethodIcon(
                social || EUserLoginMethod.NORMAL,
                isDarkMode,
                "dark:text-white"
              )}
              {getSocialDisplayText()}
            </div>
          </div>

          <AppInput
            disabled
            value={profile?.email}
            classNameRoot="max-w-[400px] w-full"
          />
        </div>
      </SectionGrid>

      {!social && <ChangePassword />}
    </>
  );
};

export default AccountInfo;
