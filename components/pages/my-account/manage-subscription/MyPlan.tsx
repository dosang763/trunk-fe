"use client";

import AppButton from "@/components/base/AppButton";
import { toastError, toastSuccess } from "@/components/base/Toast";
import useAuth from "@/hooks/useAuth";
import { useListenCancelRefundPayment } from "@/hooks/useListenCancelRefundPayment";
import { IResponsePayment } from "@/hooks/useListenPaymentCompleted";
import useModal from "@/hooks/useModal";
import { SubscriptionService } from "@/services/subscription/SubscriptionService";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { formatSmartNumber } from "@/utils/FormatNumber";
import { AxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useCallback } from "react";
import { useDispatch } from "react-redux";
import SectionGrid from "../components/SectionGrid";
import useManageAccount from "../hooks/useManageAccount";
import SubscriptionEmpty from "./SubscriptionEmpty";
import Tooltip from "@/components/base/Tooltip";

const MyPlan = () => {
  const dispatch = useDispatch();
  const { shift } = useModal();
  const t = useTranslations("common");
  const { mySubscriptionPlan, profile, isActiveMyPlan } = useAuth();
  const { getProfile } = useManageAccount();

  const onConfirmCancelSubscription = useCallback(async () => {
    if (!profile?.myPlan?.id) return;
    try {
      const data = await SubscriptionService.cancelSubscription(
        profile?.myPlan?.id
      );

      if (data) {
        toastSuccess(t("payment.cancellation-confirmed"));
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/cancel-subscription-success",
            propsState: {
              title: t("manage-account.cancel-subscription-success.title"),
              description: t(
                "manage-account.cancel-subscription-success.description"
              ),
              confirmText: t("button.ok"),
              onConfirmHandler: () => {
                shift();
              },
              onCloseHandler: () => {
                shift();
              },
            },
          })
        );
      }
    } catch (error) {
      const err = error as AxiosError;
      if (err.response?.data) {
        toastError((err.response.data as any).message);
      } else {
        toastError(err.message);
      }
    } finally {
      getProfile();
    }
  }, [mySubscriptionPlan, dispatch]);

  useListenCancelRefundPayment((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getProfile();
      dispatch(accessibilityActions.setLoading(false));
    }
  });
  const onHandleCancelSubscription = () => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/cancel-subscription",
        propsState: {
          onConfirmHandler: () => {
            dispatch(accessibilityActions.setLoading(true));
            onConfirmCancelSubscription();
          },
        },
      })
    );
  };

  const priceFerMonth = Number(mySubscriptionPlan?.pricePerDuration);
  // Number(mySubscriptionPlan?.price) / Number(mySubscriptionPlan?.duration);

  return (
    <SectionGrid title={t("manage-subscription.my-plan")}>
      {isActiveMyPlan ? (
        <>
          <div className="flex flex-row items-stretch border border-secondary/30 dark:border-neutral-gray8/30 rounded-lg max-w-full md:max-w-[526px] w-full h-[90px] bg-white dark:bg-primary2">
            <div className="flex flex-col justify-center gap-1 items-center flex-1">
              <Tooltip
                message={`${mySubscriptionPlan?.name}`}
                containerClassName="!flex justify-center items-center"
              >
                <span className="text-lg text-primary2 font-bold dark:text-white max-w-[250px] overflow-hidden whitespace-nowrap text-ellipsis px-1.5">
                  {mySubscriptionPlan?.name}
                </span>
              </Tooltip>
              <span className="bg-tertiary/8 dark:bg-tertiary/18 text-secondary/60 dark:text-neutral-gray8/60 rounded-full text-tiny leading-[130%] font-medium max-w-[120px] w-full py-1 text-center">
                {mySubscriptionPlan?.subheader}{" "}
                {mySubscriptionPlan?.subheader === "1"
                  ? t("manage-subscription.month")
                  : t("modal-subscription.months")}
              </span>
            </div>
            <div className="flex flex-col justify-center gap-1 items-center bg-tertiary/8 dark:bg-tertiary/18 flex-1">
              {mySubscriptionPlan?.discountRate && (
                <span className="py-0.5 px-2.5 bg-primary text-white rounded-base font-bold min-h-7">
                  {mySubscriptionPlan?.discountRate || 0}%{" "}
                  {t("manage-subscription.off")}
                </span>
              )}

              <span className="text-primary text-sm font-bold dark:text-primary">
                $ {formatSmartNumber(priceFerMonth)}/
                {t("manage-subscription.month")}
              </span>
            </div>
          </div>
          {profile?.myPlan?.status === "active" && (
            <AppButton
              className="mt-5 w-full md:w-[140px]"
              size="s"
              variant="outlined"
              color="tertiary"
              onClick={onHandleCancelSubscription}
            >
              {t("manage-subscription.cancel-plan")}
            </AppButton>
          )}
        </>
      ) : (
        <SubscriptionEmpty className="!h-[110px]" />
      )}
    </SectionGrid>
  );
};

export default MyPlan;
