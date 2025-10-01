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
        "fixed z-50 left-0 bottom-0 p-0 text-white max-w-[405px] translate-y-[1px]",
        { hidden: !isAuth || !isFirstVisit }
      )}
    >
      <div className="relative bg-[#2C2C2C] border border-neutral-gray8/16 rounded-t-lg rounded-b-none md:rounded-lg p-[30px]">
        {/* <button
          aria-label="Close cookie banner"
          className="absolute top-[10px] right-[10px] w-[28px] h-[28px] rounded-md bg-[#3A3A3A] flex items-center justify-center hover:bg-[#4A4A4A]"
          onClick={() => setIsFirstVisit(false)}
        >
          <CloseIcon className="w-[16px] h-[16px] text-neutral-gray8/60 relative top-[2px] -right-[2px]" />
        </button> */}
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
        <div className="flex flex-row items-center gap-[8px] mt-[10px]">
          {/* <AppButton
            variant="outlined"
            color="tertiary"
            size="s"
            className="text-white border border-neutral-gray8/16! hover:text-white! flex-[1] bg-[#2C2C2C]!"
            onClick={onHandleAction.bind(null, false)}
          >
            {t("modal-cookie-settings.reject-all")}
          </AppButton> */}
          <AppButton
            variant="outlined"
            color="tertiary"
            size="s"
            className="text-white border border-neutral-gray8/16! hover:text-white! flex-[3] bg-[#2C2C2C]!"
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
