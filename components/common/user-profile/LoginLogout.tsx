"use client";

import UserProfile1Icon from "@/public/icons/user-profile-1.svg";
import UserProfile2Icon from "@/public/icons/user-profile-2.svg";
import Google2Icon from "@/public/icons/google-2.svg";
import CloseIcon from "@/public/icons/close.svg";

import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useEffect, useRef } from "react";
import classNames from "classnames";
import Account from "./Account";
import Subscription from "./Subscription";
import LanguageSelect from "./LanguageSelect";
import AccessibilityMore from "./AccessibilityMore";
import { useClickOutside } from "@/hooks/useClickOutside";
import AppButton from "@/components/base/AppButton";
import { authActions, authAsyncActions } from "@/stores/auth/authSlice";
import MyLibrary from "./MyLibrary";
import Setting from "./Setting";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { usePathname, useRouter } from "next/navigation";
import useAccessibility from "@/hooks/useAccessibility";
import { useTranslations } from "next-intl";
import { JSX } from "react";
import useAuth from "@/hooks/useAuth";
import { EUserLoginMethod } from "@/stores/auth/authSlice";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { getLoginMethodIcon } from "@/utils/methodIconHelper";
import { useTheme } from "@/hooks/useTheme";
import TwitterLoginIcon from "@/public/icons/x-twitter-white-20.svg";
import IconMenu from "@/public/icons/icon-menu.svg";
import IconUser from "@/public/icons/icon-user.svg";
const LoginLogout = () => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(380);
  const [isMdDown] = useWindowResizeMobile(768);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isExpandQuickPanel, setIsExpandQuickPanel } = useAccessibility();
  const containerRef = useRef<HTMLDivElement>(null);
  const container2Ref = useRef<HTMLDivElement>(null);
  const { setLoginInfo, isAuth, profile, loginInfo } = useAuth();
  const { isDarkMode } = useTheme();
  const loginMethod = loginInfo.method;
  const isSNS = loginMethod !== "email";
  const socialIconMap: Record<string, JSX.Element> = {
    email: <UserProfile2Icon />,
    google: <Google2Icon />,
  };
  const renderUserIcon = () => {
    if (!isAuth) {
      return isMdDown ? <IconMenu /> : <UserProfile2Icon />;
    }

    return loginMethod && loginMethod !== "email" ? (
      loginMethod === "twitter" ? (
        <TwitterLoginIcon />
      ) : (
        getLoginMethodIcon(loginMethod, isDarkMode, "fill-white") ?? (
          <IconUser />
        )
      )
    ) : (
      <IconUser />
    );
  };

  const handleLogout = () => {
    setIsExpandQuickPanel(false);
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm",
        propsState: {
          title: t("log-out.log-out"),
          description: t("log-out.log-out-note"),
          confirmText: t("log-out.log-out"),
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: async () => {
            // Set login info with profile email before logout
            if (profile?.email) {
              setLoginInfo({
                method: isSNS ? loginMethod : EUserLoginMethod.NORMAL,
                email: profile.email,
                showSignBackInModal: false,
              });
            }

            // Call logout API first, then clear tokens
            dispatch(
              authAsyncActions.logout({
                showSignBackInModal: false,
              })
            );
            dispatch(contentWatchedActions.resetContentWatched());
            dispatch(modalSliceActions.shiftFromQueue());
            router.push("/");
          },
        },
      })
    );
  };
  useClickOutside([containerRef, container2Ref], () => {
    setIsExpandQuickPanel(false);
  });
  useEffect(() => {
    setIsExpandQuickPanel(false);
  }, [pathname, setIsExpandQuickPanel]);

  const Menu = () => {
    return (
      <>
        <Account />
        <Subscription />

        {/* <MyLibrary /> */}

        {/* <LanguageSelect /> */}
        {isAuth && <Setting />}
        <div className="h-px bg-secondary/18 dark:bg-neutral-gray8/16" />
        <AccessibilityMore />
        {isAuth && (
          <>
            <div className="h-px bg-secondary/18 dark:bg-neutral-gray8/16" />
            <AppButton
              variant="plain"
              color="secondary"
              className="font-bold text-base leading-[22px] text-primary2 dark:bg-transparent dark:text-white hover:text-primary2 dark:hover:text-white"
              onClick={handleLogout}
            >
              {t("my-profile.logout")}
            </AppButton>
          </>
        )}
      </>
    );
  };

  return (
    <>
      <div ref={containerRef} className="relative">
        <div
          className="rounded-[10px] border border-[#EBEBF5]/60 cursor-pointer h-[36px] flex items-center justify-center w-[36px]"
          onClick={() => setIsExpandQuickPanel()}
        >
          <div>{renderUserIcon()}</div>
        </div>

        {isExpandQuickPanel && (
          <div
            className={classNames(
              "absolute -right-2 lg:right-0 pt-[25px] pb-[20px] px-[20px] top-[calc(100%+16px)]",
              "min-w-[360px] flex-col gap-5",
              "bg-white dark:bg-primary2 rounded-xl shadow-lg border border-secondary/60",
              "hidden sm:flex"
            )}
          >
            <Menu />
          </div>
        )}
      </div>
      <div
        ref={container2Ref}
        className={classNames(
          "fixed top-0 left-0 w-full h-full bg-white dark:bg-primary2",
          {
            hidden: !isExpandQuickPanel,
            "block sm:hidden": isExpandQuickPanel,
          }
        )}
      >
        <div className="mt-[30px] px-5 ml-auto">
          <div
            className={classNames(
              "ml-auto",
              "w-[30px] h-[30px] rounded-[8px]",
              "flex items-center justify-center cursor-pointer",
              "bg-tertiary/12 dark:bg-Dark-Fills-Tertiary"
            )}
            onClick={setIsExpandQuickPanel.bind(null, false)}
          >
            <CloseIcon className="text-secondary dark:text-neutral-gray8" />
          </div>
        </div>
        <div
          className={classNames(
            "pt-[20px] pb-[20px] px-[20px] top-[calc(100%+16px)]",
            " flex flex-col gap-5",
            {
              "max-w-[360px] ": isMobile,
            },
            {
              "min-w-[360px]": !isMobile,
            }
          )}
        >
          <Menu />
        </div>
      </div>
    </>
  );
};

export default LoginLogout;
