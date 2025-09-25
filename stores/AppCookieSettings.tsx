"use client";

import CloseIcon from "@/public/icons/close.svg";

import AppButton from "@/components/base/AppButton";
import classNames from "classnames";
import useCookieSettings from "./cookie-settings/useCookieSettings";
import { useCallback, useEffect } from "react";
import { useAppSelector } from "./hook";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

const AppCookieSettings = () => {
  const {
    isFirstVisit,
    setIsAnalyticalCookies,
    setIsFunctionalCookies,
    setIsFirstVisit,
  } = useCookieSettings();
  const { isAuth, profile } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");
  const onHandleAction = useCallback(
    (status: boolean) => {
      setIsAnalyticalCookies(status);
      setIsFunctionalCookies(status);
      setIsFirstVisit(false);
      // Mark accepted per-user to avoid showing on next logins
      try {
        if (profile?.id) {
          const key = "cookie_accept_users";
          const map = JSON.parse(localStorage.getItem(key) || "{}");
          map[String(profile.id)] = true;
          localStorage.setItem(key, JSON.stringify(map));
        }
      } catch {}
    },
    [
      profile?.id,
      setIsAnalyticalCookies,
      setIsFirstVisit,
      setIsFunctionalCookies,
    ]
  );

  // On login, decide whether to show popup: only if this user hasn't accepted before
  useEffect(() => {
    if (!isAuth || !profile?.id) return;
    try {
      const key = "cookie_accept_users";
      const map = JSON.parse(localStorage.getItem(key) || "{}");
      const accepted = !!map[String(profile.id)];
      setIsFirstVisit(!accepted);
    } catch {
      setIsFirstVisit(true);
    }
  }, [isAuth, profile?.id, setIsFirstVisit]);
  return (
    <div
      className={classNames(
        "fixed z-50 left-0 bottom-0 p-0 text-white max-w-[405px]",
        { hidden: !isAuth || !isFirstVisit }
      )}
    >
      <div className="relative bg-[#2C2C2C] border border-neutral-gray8/16 rounded-lg p-[30px]">
        <div className="font-extrabold text-tiny text-white">
          {t("modal-cookie-settings.title")}
        </div>
        <div className="font-medium text-[11px] leading-[130%] text-neutral-gray8/60 mt-[5px]">
          {t("modal-cookie-settings.note")}
          <Link
            passHref
            href="/help?tab=privacy"
            className="underline text-blue"
          >
            {t("log-in.privacy")}
          </Link>{" "}
          or{" "}
          <Link
            passHref
            href="/help?tab=cookie"
            className="underline text-blue"
          >
            {t("modal-cookie-settings.note-cookie")}
          </Link>{" "}
          {t("modal-cookie-settings.note-us")}
        </div>
        <div className="flex flex-row items-center gap-[5px] mt-[5px]">
          <AppButton
            variant="outlined"
            color="tertiary"
            size="s"
            className="text-white border border-neutral-gray8/16! hover:text-white! w-full bg-[#2C2C2C]!  "
            onClick={onHandleAction.bind(null, true)}
          >
            {t("modal-cookie-settings.accept-all")}
          </AppButton>
        </div>
      </div>
    </div>
  );
};

export default AppCookieSettings;
