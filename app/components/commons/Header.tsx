import classNames from "classnames";
import moment from "moment";
import Head from "next/head";
import { useRouter } from "next/router";
import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { MENU_CODE, ROUTER, ROUTER_REDIRECT_HOME } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { accessibilityActions } from "../../features/accessibility/accessibilitySlice";
import { contractActions } from "../../features/contract/contractSlice";
import { badgeActions } from "../../features/marketplace/badgeSlice";
import { characterActions } from "../../features/marketplace/characterSlice";
import { equipmentActions } from "../../features/marketplace/equipmentSlice";
import { marketplaceActions } from "../../features/marketplace/marketplaceSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { collectionActions } from "../../features/profile/collectionSlice";
import { BACK_TO_MY_COLLECTION, TRoute, routeActions } from "../../features/route/routeSlice";
import { sidebarFilterActions } from "../../features/sidebarFilter/sidebarFilterSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import useDidClickOutside from "../../hooks/useClickOutSide";
import characterApi from "../../services/query/endpoints/character";
import marketplaceApi from "../../services/query/endpoints/marketplace";
import resourceApi from "../../services/query/endpoints/resource";
import userApi from "../../services/query/endpoints/user";
import MenuIcon from "../icons/MenuIcon";
import { LoginLogout } from "./LoginLogout";
import { ThemeSwitcher } from "./ThemeSwitcher";

import { SettingGroup } from "@/app/classes/API-enum";
import settingAPI from "@/app/services/query/endpoints/setting";
import { TWebtoonComicsTabOptions } from "../../classes/Comic";
import { comicSliceActions } from "../../features/comic/comicSlice";
import { menuStatusSliceActions } from "../../features/userMenu/menuStatus";
import LogoHeader from "../icons/LogoHeader";
interface Props extends BaseHTMLAttributes<HTMLDivElement> {
  bAlwaysOnTop?: boolean;
  className?: string;
}

interface IUserInfoData {
  userId: string | number;
  notificationId: string | number;
}

export default function Header({ bAlwaysOnTop, className }: Props): React.ReactElement {
  const { lang } = useContext(AppContext).state;
  const dispatch = useAppDispatch();
  const routeState = useAppSelector((state) => state.route);
  const authState = useAppSelector((state) => state.auth);
  const nftState = useAppSelector((state) => state.nft);
  const profileState = useAppSelector((state) => state.profile);
  const listAccountOfAllEmail = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountOfAllEmail);
  const accessibilityState = useAppSelector((state) => state.accessibility);

  const [, setIsExpand] = useState(false);

  const [getMarketFee] = marketplaceApi.useLazyGetFeeQuery();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [getCharacterMaxLevel] = characterApi.useLazyGetCharacterMaxLevelQuery();
  const [getNotificationsIndividual, { data }] =
    resourceApi.useGetNotificationsIndividualMutation();
  const [getNotificationsIndividualCount] =
    resourceApi.useLazyGetNotificationsIndividualCountQuery();
  const router = useRouter();
  const [setIsReadIndividual] = resourceApi.useLazySetIsReadIndividualQuery();
  // const [getUserMenu] = userMenuApi.useLazyGetUserMenuQuery();
  const [getSettingUser] = settingAPI.useLazyGetSettingUserQuery();

  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  useEffect(() => {
    // getUserMenu({}).then((res) => {
    //   if (res.data) {
    //     dispatch(menuStatusSliceActions.changeMenuStatus((res.data as any).data));
    //   }
    // });
    getSettingUser(SettingGroup.UI_MENU).then((res) => {
      if (res.data) {
        dispatch(menuStatusSliceActions.changeMenuStatus((res.data as any).data));
      }
    });
  }, []);

  const options = useMemo(() => {
    return [
      {
        value: ROUTER.ABOUT,
        code: MENU_CODE.ABOUT,
      },
      {
        value: ROUTER.WEBTOON,
        code: MENU_CODE.WEBTOON,
      },
      {
        value: ROUTER.MARKETPLACE,
        code: MENU_CODE.MARKETPLACE,
      },
      {
        value: ROUTER.EVENTS,
        code: MENU_CODE.EVENTS,
      },
      {
        value: ROUTER.MY_CHARACTERS,
        code: MENU_CODE.MY_CHARACTERS,
      },
      {
        value: ROUTER.PROFILE,
        code: MENU_CODE.PROFILE,
      },
      {
        value: ROUTER.HELP,
        code: MENU_CODE.HELP,
      },
      {
        value: ROUTER.LINK_TREE,
        code: MENU_CODE.LINK_TREE,
      },
    ];
  }, [lang]);

  const mapOptions = useMemo(() => {
    // const ops = menuStatus
    //   .filter((item: any) => item.status)
    //   .map((item: any) => {
    //     return {
    //       label: item.title,
    //       value: options.find((e: any | undefined) => e.code === item.code)?.value,
    //       code: item.code,
    //     };
    //   });
    // return ops;

    const ops = menuStatus
      .filter((item: any) => item.status === "active")
      .map((item: any) => {
        const code = item.key;
        const matchedOption = options.find((e: any) => e.code === code);

        if (!matchedOption) return null;

        return {
          label: item.value,
          value: matchedOption.value,
          code,
        };
      })
      .filter(Boolean);

    return ops;
  }, [options, menuStatus]);

  const [conditionForHeaderMenu, setConditionForHeaderMenu] = useState(
    window.innerWidth >= 960 && window.innerWidth < 1200
  );

  const titlePage = useMemo(() => {
    const rs = options.find((option: any | undefined) => {
      return option?.value === routeState.here || option?.value === `/${router.query.page}`;
    });
    return (rs as any)?.label;
  }, [options, routeState.here, router.query.page]);

  const wrapperRef = useRef(null);
  useDidClickOutside(wrapperRef, () => {
    setIsExpand(false);
  });

  const handleOnMenuBtnClicked = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      dispatch(accessibilityActions.toggleMenu());
    },
    [dispatch]
  );

  const handleClickTab = useCallback(
    (
      page: string,
      route: string,
      item: { label: string | undefined; value: string; newTab?: boolean }
    ) => {
      if (item.newTab) {
        window.open(page, "_blank", "noopener,noreferrer");
      } else {
        if (route === ROUTER.WEBTOON) {
          dispatch(comicSliceActions.changeTabComics(TWebtoonComicsTabOptions.HOME));
        }

        dispatch(routeActions.setRoute(route as TRoute));
        router.push(
          item.value === "/my-profile" && !!localStorage.getItem(BACK_TO_MY_COLLECTION)
            ? ROUTER.MY_COLLECTION
            : page
        );
      }
      localStorage.removeItem(BACK_TO_MY_COLLECTION);
      dispatch(sidebarFilterActions.clearAllFilter());
      dispatch(marketplaceActions.resetFilter());
    },
    [dispatch, router]
  );

  const handleOnLogoBtnClicked = useCallback(() => {
    const route: TRoute = "/";
    if (router.pathname === route) {
      window.location.reload();
    }
    router.push(route);
  }, [router]);

  const isUserHaveWallet = useCallback(async () => {
    if (
      profileState.myProfile.userProfile &&
      profileState.myProfile.userProfile.isUserHaveWallet === false
    ) {
      if (Object.values(ROUTER_REDIRECT_HOME).includes(router.pathname)) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "You need to select the network that you will use first !!!",
          })
        );
        router.push(ROUTER.HOME);
      }
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/require-create-new-wallet",
          propsState: { bCloseBtn: false, bBlockClickBGCloseModal: true },
        })
      );
    }
  }, [router, dispatch, profileState.myProfile.userProfile]);

  const windowResizeListener = useCallback(() => {
    setConditionForHeaderMenu(window.innerWidth >= 960 && window.innerWidth < 1200);
  }, []);

  const compareCurrentDate = useCallback(() => {
    const currentDateFromLocal = localStorage.getItem("currentDay");
    const listUserId = JSON.parse(localStorage.getItem("listUserIdSignin") || "[]");
    const currentUser = listUserId.find(
      (ele: IUserInfoData) => ele.userId === profileState.myProfile.userProfile?.id
    );
    return (
      currentDateFromLocal !== moment().format("YYYY-MM-DD") ||
      !currentUser ||
      (currentUser && currentUser.notificationId !== data?.data.id)
    );
  }, [profileState.myProfile.userProfile?.id, data]);

  const handleNotificationIndividualModal = useCallback(() => {
    if (data && data.data) {
      setIsReadIndividual(undefined);
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/notification-individual",
          propsState: data.data,
        })
      );
      getNotificationsIndividualCount(data.data.id);
    }
  }, [data, dispatch, getNotificationsIndividualCount, setIsReadIndividual]);

  const handleGetData = useCallback(async () => {
    await getUserProfile(undefined);
  }, [getUserProfile]);

  useEffect(() => {
    window.addEventListener("resize", windowResizeListener);

    return () => window.removeEventListener("resize", windowResizeListener);
  }, [windowResizeListener]);

  useEffect(() => {
    if (!authState.bLoggingOut && authState.isAuth) {
      handleGetData();
    }
  }, [router.query.tab, authState.isAuth, authState.bLoggingOut, nftState.timeStampAction]);

  useEffect(() => {
    if (data && data.data) {
      handleNotificationIndividualModal();
    }
  }, [data]);

  useEffect(() => {
    if (profileState.myProfile.userProfile?.id) {
      isUserHaveWallet();
      if (!authState.bLoggingOut && authState.isAuth) {
        getNotificationsIndividual(undefined);
      }
    }
  }, [profileState.myProfile.userProfile?.id, authState.isAuth, authState.bLoggingOut]);

  useEffect(() => {
    if (
      listAccountOfAllEmail &&
      profileState.myProfile.userProfile &&
      JSON.parse(listAccountOfAllEmail)[profileState.myProfile.userProfile.id]
    ) {
      const listAccountStorage =
        JSON.parse(listAccountOfAllEmail)[profileState.myProfile.userProfile.id];
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.listAccountStorage,
        JSON.stringify(listAccountStorage)
      );
    }
  }, [listAccountOfAllEmail, profileState.myProfile.userProfile?.id]);

  useEffect(() => {
    if (
      profileState.myProfile.userProfile &&
      listAccountOfAllEmail &&
      JSON.parse(listAccountOfAllEmail)[profileState.myProfile.userProfile.id]
    ) {
      const listAccountStorage =
        JSON.parse(listAccountOfAllEmail)[profileState.myProfile.userProfile.id];
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.listAccountStorage,
        JSON.stringify(listAccountStorage)
      );
    }
  }, [profileState, listAccountOfAllEmail]);

  useEffect(() => {
    if (authState.isAuth) {
      getMarketFee(undefined);
      getCharacterMaxLevel(undefined);
    }
  }, [getMarketFee, getCharacterMaxLevel, authState.isAuth]);

  useEffect(() => {
    if (routeState.here !== "/marketplace" && `/${router.query.page}` !== ROUTER.MARKETPLACE) {
      dispatch(badgeActions.setDefaultState());
      dispatch(characterActions.setDefaultState());
      dispatch(equipmentActions.setDefaultState());
    }
  }, [dispatch, routeState.here, router.query.page]);

  useEffect(() => {
    const isConnected = localStorage.getItem(LOCAL_STORAGE_KEYS.isConnected);
    dispatch(contractActions.handleActivate(!!isConnected));
  }, [dispatch]);

  useEffect(() => {
    if (router.query.tab !== "my-collection") {
      dispatch(collectionActions.resetFilterCollectionState());
    }
  }, [dispatch, router.query.tab]);

  return (
    <header
      className={classNames(
        {
          "!z-20": bAlwaysOnTop,
          sticky: bAlwaysOnTop,
          "top-0": bAlwaysOnTop,
        },
        "h-[60px] lg:h-[70px] flex flex-row items-center justify-between px-8",
        "bg-header-light dark:bg-header-dark transition-colors select-none",
        (router.pathname === ROUTER.MY_CHARACTERS ||
          router.pathname === "/[page]/[nftType]/[id]" ||
          router.pathname === "/marketplace/[nftType]/[id]") &&
          "lg:min-w-[1240px] lg:w-full",
        className
      )}
    >
      {titlePage && (
        <Head>
          <title>{`${titlePage} - TOO3`}</title>
        </Head>
      )}

      <div className={classNames("flex gap-[24px]")}>
        <div onClick={handleOnLogoBtnClicked} className="w-[120px] h-[18px] relative">
          <LogoHeader />
        </div>

        <div className="hidden tablet-sm:flex flex-row">
          <div
            className={classNames(
              "flex flex-row items-center gap-[30px] -mx-5 tablet-sm:-mx-2 2xl:-mx-5"
            )}
          >
            {mapOptions.map((item: any, index) => {
              return (
                <div
                  key={index}
                  className={classNames(
                    "cursor-pointer h-full flex items-center relative",
                    "transition-transform duration-300 ease-in",
                    index <= mapOptions.length - 1 &&
                      index > 4 &&
                      conditionForHeaderMenu &&
                      "!hidden"
                  )}
                  onClick={() => handleClickTab(item.value, item.value, item)}
                >
                  {((item as any).value === routeState.here ||
                    (item as any).value === `/${router.query.page}` ||
                    (router.query.page === ROUTER.MY_CHARACTERS &&
                      (item as any).value === ROUTER.READ_TO_EARN) ||
                    (routeState.here === ROUTER.MY_CHARACTERS &&
                      (item as any).value === ROUTER.READ_TO_EARN)) && (
                    <div
                      className={classNames(
                        "absolute bottom-[-23px] 3xl:bottom-[-23px]",
                        "h-[3px] rounded-[50px] w-full",
                        "bg-white dark:bg-main"
                      )}
                    ></div>
                  )}
                  <div
                    className={classNames(
                      "text-base",
                      item.value === routeState.here ||
                        item.value === `/${router.query.page}` ||
                        (router.query.page === ROUTER.MY_CHARACTERS &&
                          item.value === ROUTER.READ_TO_EARN) ||
                        (routeState.here === ROUTER.MY_CHARACTERS &&
                          item.value === ROUTER.READ_TO_EARN)
                        ? "text-white dark:text-main"
                        : "text-white/50"
                    )}
                  >
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className={classNames("flex gap-[24px]", authState.isAuth && "!gap-0")}>
        <div className="hidden tablet-sm:flex flex-row">
          <LoginLogout
            isExpandClick={accessibilityState.bMenuOn}
            className={classNames(authState.isAuth && "ml-8")}
          />
          <ThemeSwitcher className="ml-8 hidden 3xl:flex" />
          {/* <SwitchLanguages className="ml-2" /> */}
        </div>
        <ThemeSwitcher className="ml-8 flex 3xl:hidden" />
        <div className="3xl:hidden flex items-center">
          <div onClick={handleOnMenuBtnClicked}>
            <MenuIcon className="fill-icon relative w-[24px] h-[19px]" />
          </div>
        </div>
      </div>
    </header>
  );
}
