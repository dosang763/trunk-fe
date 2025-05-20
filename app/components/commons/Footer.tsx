import classNames from "classnames";
import { useRouter } from "next/router";
import { useCallback, useContext, useMemo } from "react";
import { MENU_CODE, ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { marketplaceActions } from "../../features/marketplace/marketplaceSlice";
import { TRoute, routeActions } from "../../features/route/routeSlice";
import { sidebarFilterActions } from "../../features/sidebarFilter/sidebarFilterSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import SiteWhiteLogo from "../icons/SiteWhiteLogo";
import SocialNew from "./SocialNew";
import CertikLogo from "../icons/Certik";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";

const Footer = () => {
  const { lang } = useContext(AppContext).state;
  const { linkTreeWhitePaper } = useAppSelector((state) => state.linkTree);
  const [isMobile] = useWindowResizeMobile(1024);
  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  const dispatch = useAppDispatch();
  const router = useRouter();

  const checkMenuStatus = (code: string) => {
    if (menuStatus.length > 0) {
      const item = menuStatus.find((item: any) => item.code === code);
      return item && (item as any).status;
    }
    return true;
  };

  const options = useMemo(() => {
    return [
      {
        label: lang["common/about"],
        value: ROUTER.ABOUT,
        code: MENU_CODE.ABOUT,
      },
      {
        label: lang["common/webtoon"],
        value: ROUTER.WEBTOON,
        code: MENU_CODE.WEBTOON,
      },
      {
        label: lang["common/marketplace"],
        value: ROUTER.MARKETPLACE,
        code: MENU_CODE.MARKETPLACE,
      },
      {
        label: lang["common/events"],
        value: ROUTER.EVENTS,
        code: MENU_CODE.EVENTS,
      },
      {
        label: lang["common/mc"],
        value: ROUTER.MY_CHARACTERS,
        code: MENU_CODE.MY_CHARACTERS,
      },
      {
        label: lang["common/myprofile"],
        value: ROUTER.PROFILE,
        code: MENU_CODE.PROFILE,
      },
      {
        label: lang["common/help"],
        value: ROUTER.HELP,
        code: MENU_CODE.HELP,
      },
      {
        label: lang["common/link-tree"],
        value: ROUTER.LINK_TREE,
        code: MENU_CODE.LINK_TREE,
      },
    ];
  }, [lang]);

  const handleClickTab = useCallback(
    (
      page: string,
      route: string,
      item: { label: string | undefined; value: string; newTab?: boolean },
    ) => {
      if (item.newTab) {
        window.open(page, "_blank", "noopener,noreferrer");
      } else {
        dispatch(routeActions.setRoute(route as TRoute));
        router.push(page);
      }
      dispatch(sidebarFilterActions.clearAllFilter());
      dispatch(marketplaceActions.resetFilter());
    },
    [dispatch, router],
  );

  return (
    <div className="w-full pt-[60px] pb-[67px] px-[20px] lg:px-[180px] lg:pt-[80px] lg:pb-[110px] bg-[#000] text-white/50">
      <div className="flex flex-col lg:flex-row lg:justify-between">
        {!isMobile && (
          <div>
            <div className="w-[128px] h-[33px] relative mb-[20px]">
              <SiteWhiteLogo className="cursor-default" />
            </div>
            <div className="w-[113px] h-[35px] relative">
              <CertikLogo className="cursor-default" />
            </div>
          </div>
        )}
        <div className="mx-auto">
          <div
            className={`${
              isMobile
                ? "grid grid-cols-2 gap-4"
                : "flex flex-col lg:flex-row justify-center items-center gap-[30px] lg:gap-0"
            } w-[320px] lg:w-full mb-[35px]`}
          >
            {options.map((item: any, index) => {
              return (
                <div
                  key={index}
                  className={classNames(
                    "mx-5 cursor-pointer h-full flex items-center relative",
                    "transition-transform duration-300 ease-in",
                    !checkMenuStatus(item.code) && "hidden",
                  )}
                  onClick={() =>
                    handleClickTab(
                      item.value,
                      item.value,
                      item as {
                        label: string | undefined;
                        value: string;
                        newTab?: boolean;
                      },
                    )
                  }
                >
                  <div className={classNames("text-base", "leading-16, font-[600]")}>
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="w-[320px] lg:w-full">
            <SocialNew customFill="fill-[#FFFFFF80]" isFooter={true} />
          </div>
        </div>
      </div>
      {isMobile && (
        <div className="flex flex-col justify-center items-center mt-[45px]">
          <div className="w-[128px] h-[33px] relative mb-[15px]">
            <SiteWhiteLogo className="cursor-default" />
          </div>
          <div className="w-[113px] h-[35px] relative">
            <CertikLogo className="cursor-default" />
          </div>
        </div>
      )}
      <div className="pb-[50px] border-b-[1px] border-white/10 mr-[1.25rem]"></div>
      <div className="text-[12px] leading-[12px] mt-[35px] mb-[50px] text-center lg:text-left">
        COPYRIGHT {new Date().getFullYear()} GWDC Labs Ltd. ALL RIGHTS RESERVED
      </div>
    </div>
  );
};

export default Footer;
