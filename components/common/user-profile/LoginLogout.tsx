"use client";

import UserProfile1Icon from "@/public/icons/user-profile-1.svg";
import GoogleIcon from "@/public/icons/google.svg";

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

interface ExpandContextType {
  isExpand: boolean;
  setIsExpand: (value: boolean) => void;
}
const ExpandContext = createContext<ExpandContextType>({
  isExpand: false,
  setIsExpand: () => {},
});

const LoginLogout = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExpand, setIsExpand] = useState(false);

  const dispatch = useAppDispatch();
  const { isAuth } = useAppSelector((state) => state.auth);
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
          },
        },
      })
    );
  };
  useClickOutside([containerRef], () => {
    setIsExpand(false);
  });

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
              "min-w-[360px] flex flex-col gap-5",
              "bg-white rounded-xl shadow-lg border border-secondary/60"
            )}
          >
            <Account onClick={setIsExpand.bind(null, false)} />
            <Subscription />
            {isAuth && (
              <>
                <Link href="/my-library" passHref>
                  <MyLibrary />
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
            {/* <>
            <div className={classNames("flex flex-row gap-[10px] items-center w-full")}>
              {!userProfile?.social ? (
                <div
                  className={classNames(
                    "flex justify-center items-center bg-black/70 rounded-[50%]",
                    "w-[27px] h-[27px] text-base font-semibold text-white"
                  )}
                >
                  {userProfile && <p>{userProfile.email.slice(0, 1).toUpperCase()}</p>}
                </div>
              ) : (
                <>{iconSocial && <div className={iconSocial.class}>{iconSocial.icon}</div>}</>
              )}
              <div
                className={classNames(
                  "text-base font-semibold text-center dark:text-white flex items-center",
                  "max-w-[300px] whitespace-nowrap text-ellipsis overflow-hidden"
                )}
              >
                {userProfile?.email || (userProfile?.social && userProfile?.social.socialId)}
              </div>
            </div>
            <div
              className={classNames(
                "mt-[10px] border dark:border-white/10 rounded-lg w-[285px] dark:text-white font-semibold",
                bOnMainMenu && "!w-full"
              )}
            >
              <div className="flex justify-between items-center h-10 px-4">
                <div className="flex items-center">
                  <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                    <SGTIcon />
                  </div>
                  FLKZ
                </div>
                <div className="whitespace-nowrap text-ellipsis overflow-hidden max-w-[calc((100%-90px))]">
                  {formatIntBalance(userProfile?.GTAvailable, 4)}
                </div>
              </div>
              <hr className="dark:border-white/10" />
              <div className="flex justify-between items-center h-10 px-4">
                <div className="flex items-center">
                  <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                    <SRTIcon />
                  </div>
                  EP
                </div>
                <div className="whitespace-nowrap text-ellipsis overflow-hidden max-w-[calc((100%-90px))]">
                  {formatIntBalance(userProfile?.RTAvailable, 4)}
                </div>
              </div>
            </div>
            <Button
              className={classNames("contained-secondary mt-[10px] !w-full")}
              onClick={handleOnLogoutBtnClicked}
            >
              <div className="text-base leading-[22px] font-semibold pr-2">
                {lang["button/log-out"]}
              </div>
              <div className="w-icon h-[18px] grow-0 shrink-0">
                <LogoutIcon />
              </div>
            </Button>
          </> */}
          </div>
        )}
      </div>
    </ExpandContext.Provider>
  );
};

export default LoginLogout;
export const useExpand = () => useContext(ExpandContext);
