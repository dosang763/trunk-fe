"use client";

import AppButton from "@/components/base/AppButton";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useRouter } from "@/i18n/routing";
import PickYourPlan from "@/public/images/pick-your-plan.png";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useTranslations } from "next-intl";
import Image from "next/image";

const Subscription = () => {
  const dispatch = useAppDispatch();
  const { isActiveMyPlan } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");
  const router = useRouter();
  const { mySubscriptionPlan, isAuth, getPeriodSubscription } = useAuth();
  const { setIsExpandQuickPanel } = useAccessibility();
  const [isMdDown] = useWindowResizeMobile(1025);

  const handleOpenSubscriptionModal = () => {
    setIsExpandQuickPanel();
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
      // }

      return router.push("/subscription");
    }
  };
  const redirectToSubscription = () => {
    setIsExpandQuickPanel();
    if (!isAuth || !mySubscriptionPlan) {
      handleOpenSubscriptionModal();
      return;
    }

    router.push("/my-account?tab=subscription");
  };

  return (
    <div>
      {isAuth && mySubscriptionPlan && (
        <div
          className="flex flex-row items-center justify-between bg-neutral-gray4 dark:bg-secondary2 p-4 rounded-lg "
          // onClick={redirectToSubscription}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <span className="text-sm leading-5 font-medium dark:text-white">
              {t("my-profile.my-subscription")}:
            </span>
            <span className="text-base leading-[22px] font-bold dark:text-white">
              {getPeriodSubscription(mySubscriptionPlan.durationDays) ||
                mySubscriptionPlan.name}{" "}
              Plan
            </span>
          </div>
        </div>
      )}
      {!isActiveMyPlan && (
        <div
          className="flex flex-row items-center justify-between mt-2.5 bg-primary p-4 rounded-lg text-white cursor-pointer gap-1 sm:gap-0"
          onClick={handleOpenSubscriptionModal}
        >
          <div className="flex flex-col gap-1">
            <Image
              src={PickYourPlan.src}
              alt=""
              width={PickYourPlan.width}
              height={PickYourPlan.height}
            />
            <div className="font-medium text-[11px] leading-[110%]">
              {t("my-profile.pick-plan-note")}
            </div>
            {/* <AppButton className="uppercase bg-btn-subscribe py-[5px]! px-2.5! rounded-sm border border-white text-[10px] leading-[100%] font-bold">
              {t("menu-header.subscribe")}
            </AppButton> */}
          </div>
          <AppButton className="uppercase bg-btn-subscribe py-[5px]! px-2.5! rounded-sm border border-white text-[10px] leading-[100%] font-bold">
            {t("menu-header.subscribe")}
          </AppButton>
        </div>
      )}
    </div>
  );
};

export default Subscription;
