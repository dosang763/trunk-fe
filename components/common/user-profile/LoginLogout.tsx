"use client";

import UserProfile1Icon from "@/public/icons/user-profile-1.svg";
import GoogleIcon from "@/public/icons/google.svg";
import CloseIcon from "@/public/icons/close.svg";

import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { createContext, useContext, useRef, useState } from "react";
import classNames from "classnames";
import Account from "./Account";
import Subscription from "./Subscription";
import LanguageSelect from "./LanguageSelect";
import AccessibilityMore from "./AccessibilityMore";
import { useClickOutside } from "@/hooks/useClickOutside";
import AppButton from "@/components/base/AppButton";
import { authActions } from "@/stores/auth/authSlice";
import MyLibrary from "./MyLibrary";
import Gender from "./Gender";
import Setting from "./Setting";
import Link from "next/link";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { useRouter } from "next/navigation";
import MyAccount from "./MyAccount";

interface ExpandContextType {
  isExpand: boolean;
  setIsExpand: (value: boolean) => void;
}
const ExpandContext = createContext<ExpandContextType>({
  isExpand: false,
  setIsExpand: () => {},
});

const LoginLogout = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuth } = useAppSelector((state) => state.auth);

  const containerRef = useRef<HTMLDivElement>(null);
  const container2Ref = useRef<HTMLDivElement>(null);
  const [isExpand, setIsExpand] = useState(false);

  const handleLogout = () => {
    setIsExpand(false);
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm",
        propsState: {
          title: "Logout",
          description: "Are you sure you want to log out?",
          confirmText: "Logout",
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: () => {
            dispatch(authActions.logout());
            dispatch(contentWatchedActions.resetContentWatched());
            dispatch(modalSliceActions.shiftFromQueue());
            router.push("/");
          },
        },
      })
    );
  };
  useClickOutside([containerRef, container2Ref], () => {
    setIsExpand(false);
  });

  const Menu = () => {
    return (
      <>
        <Account onClick={setIsExpand.bind(null, false)} />
        <Subscription />
        {isAuth && (
          <>
            <Link
              href="/my-library"
              passHref
              onClick={() => setIsExpand(false)}
            >
              <MyLibrary />
            </Link>
            <Link
              href="/my-account"
              passHref
              onClick={() => setIsExpand(false)}
            >
              <MyAccount />
            </Link>
            <Gender />
          </>
        )}
        <LanguageSelect />
        {isAuth && <Setting />}
        <div className="h-px bg-secondary/18" />
        <AccessibilityMore />
        {isAuth && (
          <>
            <div className="h-px bg-secondary/18" />
            <AppButton
              variant="plain"
              color="secondary"
              className="font-bold text-base leading-[22px] text-primary2"
              onClick={handleLogout}
            >
              Logout
            </AppButton>
          </>
        )}
      </>
    );
  };

  return (
    <ExpandContext.Provider value={{ isExpand, setIsExpand }}>
      <div ref={containerRef} className="relative">
        {isAuth ? (
          <div
            className="p-1.5 rounded-xl border border-[#EBEBF5]/30 cursor-pointer"
            onClick={() => setIsExpand(!isExpand)}
          >
            <GoogleIcon />
          </div>
        ) : (
          <div
            className="p-1.5 rounded-xl border border-[#EBEBF5]/30 cursor-pointer"
            onClick={() => setIsExpand(!isExpand)}
          >
            <UserProfile1Icon />
          </div>
        )}

        {isExpand && (
          <div
            className={classNames(
              "absolute -right-2 lg:right-0 pt-[25px] pb-[20px] px-[20px] top-[calc(100%+16px)]",
              "min-w-[360px] flex-col gap-5",
              "bg-white rounded-xl shadow-lg border border-secondary/60",
              "hidden sm:flex"
            )}
          >
            <Menu />
          </div>
        )}
      </div>
      <div
        ref={container2Ref}
        className={classNames("fixed top-0 left-0 w-full h-full bg-white", {
          hidden: !isExpand,
          "block sm:hidden": isExpand,
        })}
      >
        <div className="mt-[30px] mb-5 px-5 ml-auto">
          <div
            className={classNames(
              "ml-auto",
              "w-[30px] h-[30px] rounded-[8px]",
              "flex items-center justify-center cursor-pointer",
              "bg-tertiary/12 dark:bg-Dark-Fills-Tertiary"
            )}
            onClick={() => setIsExpand(!isExpand)}
          >
            <CloseIcon className="fill-Label-Secondary dark:fill-Dark-Label-Secondary" />
          </div>
        </div>
        <div
          className={classNames(
            "pt-[25px] pb-[20px] px-[20px] top-[calc(100%+16px)]",
            "min-w-[360px] flex flex-col gap-5"
          )}
        >
          <Menu />
        </div>
      </div>
    </ExpandContext.Provider>
  );
};

export default LoginLogout;
export const useExpand = () => useContext(ExpandContext);
