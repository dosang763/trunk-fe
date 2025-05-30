import { accessibilityActions } from "@/app/features/accessibility/accessibilitySlice";
import { modalSliceActions } from "@/app/features/modal/modal";
import classNames from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { TIconSocial } from "../../classes/Social";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { listLoginSNS } from "../../config/social";
import { MENU_CODE, ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { accountSliceActions } from "../../features/account/account";
import { authActions } from "../../features/auth/authSlice";
import { TRoute } from "../../features/route/routeSlice";
import { useAppDispatch, useAppSelector, useMouseClick } from "../../hooks/common";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import authApi from "../../services/query/endpoints/auth";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import LogoutIcon from "../icons/LogoutIcon";
import { SGTIcon } from "../icons/SGTIcon";
import { SRTIcon } from "../icons/SRTIcon";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface Props extends React.BaseHTMLAttributes<HTMLDivElement> {
  bOnMainMenu?: boolean;
  isExpandClick?: boolean;
}

export const LoginLogout = ({ className, bOnMainMenu, isExpandClick }: Props) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const [isExpand, setIsExpand] = useState(false);
  const [iconSocial, setIconSocial] = useState<TIconSocial | null>();
  const { lang } = useContext(AppContext).state;
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [logout] = authApi.useLogoutMutation();
  const [isMobile] = useWindowResizeMobile(1440);
  const { linkTreeWhitePaper } = useAppSelector((state) => state.linkTree);

  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  const checkMenuStatus = (code: string) => {
    if (menuStatus.length > 0) {
      const item = menuStatus.find((item: any) => item.code === code);
      return item && (item as any).status;
    }
    return true;
  };

  useMouseClick(() => {
    setIsExpand(false);
  });

  useEffect(() => {
    if (!userProfile?.social) return;
    const icon = listLoginSNS.find((item) => item.type === userProfile?.social.type);
    if (icon) setIconSocial(icon);
    else setIconSocial(null);
  }, [userProfile?.social, userProfile?.social?.type]);

  useEffect(() => {
    setIsExpand(isExpandClick || false);
  }, [isExpandClick]);

  const handleOnBalanceClicked = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!isMobile && authState.isAuth) {
        e.stopPropagation();
        setIsExpand(!isExpand);
      }
    },
    [isExpand, authState.isAuth, isMobile],
  );

  const handleOnExpandedPanelClicked = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
  }, []);

  const channelLogout = new BroadcastChannel("logout_success");

  const handleOnLogoutBtnClicked = useCallback(async () => {
    setIsExpand(false);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.ref);
    dispatch(authActions.startLogout());
    dispatch(accountSliceActions.changeAccount(undefined));
    dispatch(authActions.setToken(undefined));
    router.replace(ROUTER.HOME);
    logout(undefined);
    channelLogout.postMessage("Logout success!");
  }, [dispatch, logout, router]);

  const handleOnLoginBtnClicked = useCallback(
    async (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      router.push(ROUTER.LOGIN);
    },
    [router],
  );

  const handleOpenUpgradeModal = useCallback(() => {
    dispatch(accessibilityActions.hiddenMenu());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/login",
      }),
    );
  }, [dispatch, router]);

  const renderLoginButton = useCallback(
    () => (
      <div className="mt-[5px] border-t-[1px] pt-[15px] tablet-sm:pt-0 tablet-sm:mt-0 border-black/10">
        <Button
          className={classNames(
            className,
            "px-[14px] py-[9px] dark:border-white/10 w-full tablet-sm:w-fit tablet-sm:ml-[20px] contained-primary",
          )}
          onClick={handleOpenUpgradeModal}
        >
          <div className="text-base leading-[22px] font-semibold">{lang["button/log-in"]}</div>
        </Button>
      </div>
    ),
    [className, handleOnLoginBtnClicked, lang],
  );

  const handleClickOnTab = useCallback(
    (page: TRoute | string, newTab = false) => {
      if (newTab) {
        window.open(page, "_blank", "noopener,noreferrer");
        return;
      }
      router.push(page);
    },
    [router],
  );

  const renderInfoUser = useCallback(() => {
    return (
      <>
        {isMobile && (
          <div
            className={classNames(
              "border-b-[1px] border-black/10 dark:border-white/10 mb-[20px] w-full text-black/70 dark:text-white/70 text-[18px] leading-[18px] font-[600] flex flex-col gap-[5px] justify-start items-start pb-[10px]",
              !authState.isAuth && "w-full tablet-sm:w-[325px] border-b-0 mb-0",
            )}
          >
            {window.innerWidth >= 960 && window.innerWidth < 1200 && (
              <>
                <div
                  className={classNames("py-[9px]", !checkMenuStatus(MENU_CODE.HELP) && "hidden")}
                  onClick={() => handleClickOnTab(ROUTER.HELP, false)}
                >
                  {lang["common/help"]}
                </div>
                <div
                  className={classNames(
                    "py-[9px]",
                    !checkMenuStatus(MENU_CODE.LINK_TREE) && "hidden",
                  )}
                  onClick={() => handleClickOnTab(ROUTER.LINK_TREE, false)}
                >
                  {lang["common/link-tree"]}
                </div>
              </>
            )}
            <div className="pt-[7px] tablet-sm:pt-0 flex flex-row justify-between items-center w-full">
              {lang["common/mode"]}
              <ThemeSwitcher />
            </div>
          </div>
        )}
        {authState.isAuth && (
          <>
            <div className={classNames("flex flex-row gap-[10px] items-center w-full")}>
              {!userProfile?.social ? (
                <div
                  className={classNames(
                    "flex justify-center items-center bg-black/70 rounded-[50%]",
                    "w-[27px] h-[27px] text-base font-semibold text-white",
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
                  "max-w-[300px] whitespace-nowrap text-ellipsis overflow-hidden",
                )}
              >
                {userProfile?.email || (userProfile?.social && userProfile?.social.socialId)}
              </div>
            </div>
            <div
              className={classNames(
                "mt-[10px] border dark:border-white/10 rounded-lg w-[285px] dark:text-white font-semibold",
                bOnMainMenu && "!w-full",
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
          </>
        )}
      </>
    );
  }, [
    handleOnLogoutBtnClicked,
    iconSocial,
    lang,
    userProfile,
    bOnMainMenu,
    isMobile,
    authState.isAuth,
  ]);

  const renderBalanceBar = useCallback(() => {
    return (
      <div
        onClick={handleOnBalanceClicked}
        className={classNames(className, "relative select-none", bOnMainMenu && "w-full")}
      >
        {authState.isAuth && !isMobile && (
          <>
            <div
              className={classNames(
                "font-semibold text-base",
                "flex cursor-pointer items-center",
                "px-4 h-10 rounded-xl border-[#474747] border-solid border-[2px]",
                "max-w-[250px] lg:w-auto",
                bOnMainMenu
                  ? "text-black dark:text-white hidden lg:block"
                  : "text-white hidden 3xl:flex",
              )}
            >
              <div className="w-5 h-5 min-w-[20px]">
                <SRTIcon />
              </div>
              <div
                className={classNames("ml-2 mr-1 text-ellipsis overflow-hidden whitespace-nowrap")}
              >
                {formatIntBalance(userProfile?.RTAvailable)}
              </div>
              EP
              <div className="ml-2 w-[2px] h-full py-1">
                <div
                  className={classNames(
                    "h-full",
                    bOnMainMenu ? "bg-black dark:bg-white/30" : "bg-white/30",
                  )}
                ></div>
              </div>
              <div className="w-[27px] h-[27px] min-w-[22px] min-h-[22px] bg-white/20 rounded-[50%] ml-3 text-h10 text-white font-semibold flex justify-center items-center">
                {userProfile && !userProfile.social ? (
                  <p>{userProfile.email.slice(0, 1).toUpperCase()}</p>
                ) : (
                  <>{iconSocial && <div className={iconSocial.class}>{iconSocial.icon}</div>}</>
                )}
              </div>
            </div>
          </>
        )}
        <>{bOnMainMenu && renderInfoUser()}</>
        {!authState.isAuth && renderLoginButton()}
        {isExpand && (
          <div
            className={classNames(
              "absolute -right-2 lg:right-0 dark:bg-[#272829] pt-[25px] pb-[20px] px-[20px]",
              bOnMainMenu ? "bottom-12" : "top-header",
              isMobile && "top-[48px] !right-[-25px] !rounded-[10px]",
              !authState.isAuth && "top-[50px] !right-[-50px]",
              "flex flex-col items-center justify-center h-fit",
              "bg-white rounded-xl shadow-lg border dark:border-transparent",
            )}
            onClick={handleOnExpandedPanelClicked}
          >
            {renderInfoUser()}
          </div>
        )}
      </div>
    );
  }, [
    bOnMainMenu,
    className,
    handleOnBalanceClicked,
    handleOnExpandedPanelClicked,
    isExpand,
    renderInfoUser,
    userProfile,
    isMobile,
    authState.isAuth,
    renderLoginButton,
    iconSocial,
  ]);

  const renderContent = useCallback((): React.ReactElement => {
    // if (!authState.isAuth) return renderLoginButton();
    return renderBalanceBar();
  }, [renderBalanceBar]);

  return renderContent();
};
