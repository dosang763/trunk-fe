import classNames from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useContext } from "react";
import ReactDOM from "react-dom";
import { MENU_CODE, ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { accessibilityActions } from "../../features/accessibility/accessibilitySlice";
import { marketplaceActions } from "../../features/marketplace/marketplaceSlice";
import { TRoute } from "../../features/route/routeSlice";
import { sidebarFilterActions } from "../../features/sidebarFilter/sidebarFilterSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import CloseIcon from "../icons/CloseIcon";
import { LoginLogout } from "./LoginLogout";
import { comicSliceActions } from "../../features/comic/comicSlice";
import { TWebtoonComicsTabOptions } from "../../classes/Comic";
import SiteBasicIcon from "../icons/SiteBasicIcon";

interface Props {
  container: HTMLElement;
  showLoginBtn?: boolean;
}

export const MainMenu = ({ showLoginBtn = true, container }: Props): React.ReactElement => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  const checkMenuStatus = (code: string) => {
    if (menuStatus.length > 0) {
      // const item = menuStatus.find((item: any) => item.code === code);
      const item = menuStatus.find((item: any) => item.key === code);
      return item && (item as any).status;
    }
    return true;
  };

  const handleOnClicked = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
  }, []);

  const handleClickOnTab = useCallback(
    (page: TRoute | string, newTab = false) => {
      if (newTab) {
        window.open(page, "_blank", "noopener,noreferrer");
      } else {
        if (page === ROUTER.WEBTOON) {
          dispatch(comicSliceActions.changeTabComics(TWebtoonComicsTabOptions.HOME));
        }
        router.push(page);
      }
    },
    [router],
  );

  const handleOnMarketplaceRouteClicked = useCallback(() => {
    const route: TRoute = "/marketplace";
    dispatch(sidebarFilterActions.clearAllFilter());
    dispatch(marketplaceActions.resetFilter());
    router.push(route);
  }, [dispatch, router]);

  const handleOnMyProfileRouteClicked = useCallback(() => {
    const route: TRoute = "/my-profile";
    router.push(route);
  }, [router]);

  const handleOnCloseBtnClicked = useCallback(() => {
    dispatch(accessibilityActions.toggleMenu());
  }, [dispatch]);

  return ReactDOM.createPortal(
    <>
      {window.innerWidth < 960 && (
        <React.Fragment>
          <aside
            className={classNames(
              "fixed top-0 bottom-0 left-0 overflow-hidden z-[1000] overflow-y-auto overscroll-y-contain",
              "bg-white dark:bg-[#0f0f0f] p-6 transition-colors",
              "flex flex-col justify-start items-stretch w-full",
            )}
            onClick={handleOnClicked}
          >
            <div className="mb-[20px] flex justify-between items-center">
              <div className="w-[128px] relative h-[35px]">
                <SiteBasicIcon className="fill-black dark:fill-white" />
              </div>
              <div className="w-[18px] h-[18px] grow-0 shrink-0" onClick={handleOnCloseBtnClicked}>
                <CloseIcon />
              </div>
            </div>
            <div className="text-black/70 dark:text-white/70 text-[18px] leading-[18px] font-[600] flex flex-col gap-[5px] justify-start items-start">
              <div
                className={classNames("py-[9px]", !checkMenuStatus(MENU_CODE.ABOUT) && "hidden")}
                onClick={() => handleClickOnTab(ROUTER.ABOUT)}
              >
                {lang["common/about"]}
              </div>
              <div
                className={classNames("py-[9px]", !checkMenuStatus(MENU_CODE.WEBTOON) && "hidden")}
                onClick={() => handleClickOnTab(ROUTER.WEBTOON)}
              >
                {lang["common/webtoon"]}
              </div>
              <div
                className={classNames(
                  "py-[9px]",
                  !checkMenuStatus(MENU_CODE.MARKETPLACE) && "hidden",
                )}
                onClick={handleOnMarketplaceRouteClicked}
              >
                {lang["common/marketplace"]}
              </div>
              <div
                className={classNames("py-[9px]", !checkMenuStatus(MENU_CODE.EVENTS) && "hidden")}
                onClick={() => handleClickOnTab(ROUTER.EVENTS)}
              >
                {lang["common/events"]}
              </div>
              <div
                className={classNames(
                  "py-[9px]",
                  !checkMenuStatus(MENU_CODE.MY_CHARACTERS) && "hidden",
                )}
                onClick={() => handleClickOnTab(ROUTER.MY_CHARACTERS)}
              >
                {lang["common/mc"]}
              </div>
              <div
                className={classNames("py-[9px]", !checkMenuStatus(MENU_CODE.PROFILE) && "hidden")}
                onClick={handleOnMyProfileRouteClicked}
              >
                {lang["main/my-profile"]}
              </div>
              <div
                className={classNames("py-[9px]", !checkMenuStatus(MENU_CODE.HELP) && "hidden")}
                onClick={() => handleClickOnTab(ROUTER.HELP)}
              >
                {lang["common/help"]}
              </div>
              <div
                className={classNames(
                  "py-[9px]",
                  !checkMenuStatus(MENU_CODE.LINK_TREE) && "hidden",
                )}
                onClick={() => handleClickOnTab(ROUTER.LINK_TREE)}
              >
                {lang["common/link-tree"]}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center">
              {showLoginBtn && <LoginLogout bOnMainMenu />}
            </div>
          </aside>
          <div
            className={classNames(
              "absolute top-0 left-0 right-0 h-[200vh] bg-white dark:bg-[#0f0f0f] z-[90]",
            )}
          ></div>
        </React.Fragment>
      )}
    </>,

    container,
  );
};
