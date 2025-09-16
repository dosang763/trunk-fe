"use client";

import AppButton from "@/components/base/AppButton";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";
import PickYourPlan from "@/public/images/pick-your-plan.png";
import Image from "next/image";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";

const Subscription = () => {
  const dispatch = useAppDispatch();
  const { isActiveMyPlan } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");
  const router = useRouter();
  const { mySubscriptionPlan, isAuth, getPeriodSubscription } = useAuth();
  const { setIsExpandQuickPanel } = useAccessibility();
  const handleOpenSubscriptionModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/subscription",
      })
    );
  };
  const redirectToSubscription = () => {
    setIsExpandQuickPanel();
    if (!isAuth || !mySubscriptionPlan) {
      handleOpenSubscriptionModal();
      return;
    }

    router.push("/my-account?tab=subscription");
  };
  const handleSubscribeClick = () => {
    setIsExpandQuickPanel();
    router.push("/subscription");
  };

  return (
    <div>
      {isAuth && (
        <div className="flex flex-row items-center justify-between bg-neutral-gray4 dark:bg-secondary2 p-4 rounded-lg">
          {mySubscriptionPlan ? (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
              <span className="text-sm leading-5 font-medium dark:text-white">
                {t("my-profile.my-subscription")}:
              </span>
              <span
                className="text-base leading-[22px] font-bold cursor-pointer dark:text-white"
                onClick={redirectToSubscription}
              >
                {getPeriodSubscription(mySubscriptionPlan.durationDays)} Plan
              </span>
            </div>
          ) : (
            <div>
              <div className="text-base leading-[22px] font-bold dark:text-white">
                {t("my-profile.no-subscribe")}
              </div>
              <div className="font-medium text-tiny leading-[130%] text-secondary/60 dark:text-neutral-gray8/60">
                {t("my-profile.no-subscribe-note")}
              </div>
            </div>
          )}
        </div>
      )}
      {!isActiveMyPlan && (
        <div
          className="flex flex-row items-center justify-between mt-2.5 bg-primary p-4 rounded-lg text-white cursor-pointer"
          onClick={handleSubscribeClick}
        >
          <div className="flex flex-col gap-1">
            <Image
              src={PickYourPlan.src}
              alt=""
              width={PickYourPlan.width}
              height={PickYourPlan.height}
            />
            <div className="font-medium text-tiny leading-[110%]">
              {t("my-profile.pick-plan-note")}
            </div>
            <AppButton className="uppercase bg-btn-subscribe py-[5px]! px-2.5! rounded-sm border border-white text-[10px] leading-[100%] font-bold">
              {t("menu-header.subscribe")}
            </AppButton>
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
