"use client";

import Search1 from "@/public/icons/search-20.svg";
import Star1Icon from "@/public/icons/star-1.svg";

import { ThemeSwitcher } from "@/components/common/ThemeSwitcher";
import AppButton from "@/components/base/AppButton";
import LoginLogout from "@/components/common/user-profile/LoginLogout";
import { Link, useRouter, usePathname } from "@/i18n/routing";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import useAuth from "@/hooks/useAuth";
import { useEffect, useState } from "react";

export default function RightHeader() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isActiveMyPlan, isAuth } = useAuth();
  const t = useTranslations("common");
  const [isMdDown] = useWindowResizeMobile(1025);
  const [shouldShowFamilySafe, setShouldShowFamilySafe] = useState(true);

  const pathname = usePathname();

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    if (
      currentUrl === "https://smiletoon.xyz/en" ||
      currentUrl === "https://smiletoon.xyz/en/"
    ) {
      setShouldShowFamilySafe(false);
    } else {
      setShouldShowFamilySafe(true);
    }
  }, [pathname]);

  const handleOpenSubscriptionModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    if (!isAuth) {
      dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
    } else {
      // if (!isMdDown) {
      //   dispatch(
      //     modalSliceActions.addToQueue({
      //       type: "popup/subscription",
      //     })
      //   );
      //   return;
      // } else {
      //   router.push("/subscription");
      //   return;
      // }
      return router.push("/subscription");
    }
  };
  return (
    <div>
      <div className="flex flex-row gap-[10px] items-center">
        {shouldShowFamilySafe && <ThemeSwitcher />}
        <Link href="/search" passHref>
          <div className="w-[36px] h-[36px] rounded-xl border border-[#EBEBF5]/60 cursor-pointer flex items-center justify-center [&_path]:!stroke-[#FFFFFFD9]">
            <Search1 />
          </div>
        </Link>
        <LoginLogout />
        {/* <Button href="/subscription" passHref className="hidden md:flex w-1/2"> */}
        {!isActiveMyPlan && (
          <AppButton
            className="hidden md:flex bg-btn-subscribe text-white rounded-[10px] border-0
            text-sm leading-5 font-extrabold! uppercase h-[36px] gap-1 transition-all duration-300 ease-in-out"
            variant="contained"
            onClick={handleOpenSubscriptionModal}
          >
            <Star1Icon className="fill-[#FFF786] stroke-[#CC4C5C] shrink-0" />
            {t("menu-header.subscribe")}
          </AppButton>
        )}
        {/* </Button> */}
      </div>
      {/* <ThemeSwitcher className="ml-8 flex 3xl:hidden" /> */}
      {/* <div className="3xl:hidden flex items-center">
          <div onClick={handleOnMenuBtnClicked}>
            <MenuIcon className="fill-icon relative w-[24px] h-[19px]" />
          </div>
        </div> */}
    </div>
  );
}
