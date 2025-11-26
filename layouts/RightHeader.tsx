"use client";

import Search1 from "@/public/icons/search-20.svg";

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
    if (window.location.href.includes("https://smiletoon.xyz")) {
      setShouldShowFamilySafe(false);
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
        {!isActiveMyPlan && (
          <AppButton
            className="hidden sm:flex w-[63px] h-[36px] rounded-[10px] border border-[#EBEBF5]/60 cursor-pointer items-center justify-center bg-transparent px-[12px] gap-[5px]"
            variant="custom"
            onClick={handleOpenSubscriptionModal}
          >
            <div className="flex flex-col leading-none text-center text-white">
              <span
                className="text-[12px] leading-[100%] font-black tracking-[0.12em] uppercase"
                style={{
                  fontFamily: "var(--font-metropolitano), sans-serif",
                  fontWeight: "900",
                }}
              >
                {t("menu-header.vip")}
              </span>
              <span 
                className="text-[8px] leading-[100%] font-medium tracking-[0.02em]"
                style={{
                  fontFamily: "var(--font-metropolitano), sans-serif",
                  fontWeight: "500",
                }}
                >
                {t("menu-header.unlimited")}
              </span>
            </div>
          </AppButton>
        )}
        <Link href="/search" passHref>
          <div className="w-[36px] h-[36px] rounded-[10px] border border-[#EBEBF5]/60 cursor-pointer flex items-center justify-center [&_path]:!stroke-[#FFFFFFD9]">
            <Search1 />
          </div>
        </Link>
        <LoginLogout />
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
