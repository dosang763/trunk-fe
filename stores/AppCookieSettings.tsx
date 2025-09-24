"use client";

import CloseIcon from "@/public/icons/close.svg";

import AppButton from "@/components/base/AppButton";
import classNames from "classnames";
import useCookieSettings from "./cookie-settings/useCookieSettings";
import { useCallback, useEffect } from "react";
import { useAppSelector } from "./hook";
import { Link } from "@/i18n/routing";

const AppCookieSettings = () => {
  const {
    isFirstVisit,
    setIsAnalyticalCookies,
    setIsFunctionalCookies,
    setIsFirstVisit,
  } = useCookieSettings();
  const { isAuth, profile } = useAppSelector((state) => state.auth);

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
        "fixed z-50 left-0 bottom-0 p-0 xs:p-5 text-white max-w-[425px]",
        { hidden: !isAuth || !isFirstVisit }
      )}
    >
      <div className="relative bg-[#2C2C2C] border border-neutral-gray8/16 rounded-lg p-[30px]">
        <div
          className={classNames(
            "absolute top-2.5 right-2.5 z-10",
            "w-[30px] h-[30px] rounded-[8px]",
            "flex items-center justify-center cursor-pointer",
            "bg-tertiary/12 dark:bg-tertiary/24"
          )}
          onClick={() => setIsFirstVisit(false)}
        >
          <CloseIcon className="fill-Label-Secondary dark:text-neutral-gray8/60" />
        </div>
        <div className="font-extrabold text-tiny text-white">
          Welcome to SmileToon!
        </div>
        <div className="font-medium text-tiny leading-[130%] text-neutral-gray8/60 mt-[5px]">
          This site uses cookies to personalize your webtoon viewing experience,
          improve site functionality, and support marketing efforts. By Clicking
          &quot;Accept All,&quot; you consent to the use of all cookies. To
          learn more or customize your preferences, visit our{" "}
          <Link
            passHref
            href="/help?tab=privacy"
            className="underline text-blue"
          >
            Privacy Policy
          </Link>{" "}
          or{" "}
          <Link
            passHref
            href="/help?tab=cookie"
            className="underline text-blue"
          >
            Cookie settings.
          </Link>{" "}
          US residents may opt out of the sale/sharing of personal information.
        </div>
        <div className="flex flex-row items-center gap-[5px] mt-[5px]">
          <AppButton
            variant="outlined"
            color="tertiary"
            size="s"
            className="text-white border border-neutral-gray8/60! hover:text-white! w-full"
            onClick={onHandleAction.bind(null, true)}
          >
            Accept All
          </AppButton>
        </div>
      </div>
    </div>
  );
};

export default AppCookieSettings;
