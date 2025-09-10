"use client";

import AppButton from "@/components/base/AppButton";
import SectionGrid from "../components/SectionGrid";
import useAuth from "@/hooks/useAuth";
import { useTranslations } from "next-intl";
import { useDispatch } from "react-redux";
import { modalSliceActions } from "@/stores/modal/modalSlice";

const MyPlan = () => {
  const dispatch = useDispatch();
  const t = useTranslations("common");
  const { mySubscriptionPlan } = useAuth();
  const onHandleCancelSubscription = () => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/cancel-subscription",
        propsState: {
          onConfirmHandler: () => {
            console.log("onHandleCancelSubscription");
          },
        },
      })
    );
  };
  return (
    <SectionGrid title={t("manage-subscription.my-plan")}>
      <div className="flex flex-row items-stretch border border-secondary/30 dark:border-neutral-gray8/30 rounded-lg max-w-[526px] w-full h-[90px]">
        <div className="flex flex-col justify-center gap-1 items-center flex-1">
          <span className="text-lg text-primary2 font-bold dark:text-white">
            {mySubscriptionPlan?.name}
          </span>
          {/* <span className="bg-tertiary/8 rounded-full text-tiny leading-[130%] font-medium max-w-[120px] w-full py-1 text-center">
            3+3 months
          </span> */}
        </div>
        <div className="flex flex-col justify-center gap-1 items-center bg-tertiary/8 flex-1">
          <span className="py-0.5 px-2.5 bg-primary text-white rounded-base">
            {mySubscriptionPlan?.discountPrice || 0}%{" "}
            {t("manage-subscription.off")}
          </span>
          <span className="text-primary text-sm font-bold dark:text-white">
            $ {mySubscriptionPlan?.price || 0}/{t("manage-subscription.month")}
          </span>
        </div>
      </div>
      <AppButton
        className="mt-5  w-[140px]"
        size="s"
        variant="outlined"
        color="tertiary"
        onClick={onHandleCancelSubscription}
      >
        {t("manage-subscription.cancel-plan")}
      </AppButton>
    </SectionGrid>
  );
};

export default MyPlan;
