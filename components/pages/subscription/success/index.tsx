"use client";

import {
  BROADCAST_CHANNELS,
  PAYMENT_MESSAGE_TYPES,
} from "@/constants/broadcast_channels";
import {
  IResponsePayment,
  useListenPaymentCompleted,
} from "@/hooks/useListenPaymentCompleted";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import useManageAccount from "../../my-account/hooks/useManageAccount";
import AppButton from "@/components/base/AppButton";
import { useAppDispatch } from "@/stores/hook";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { modalSliceActions } from "@/stores/modal/modalSlice";

export default function SubscriptionSuccessPage() {
  const { shift } = useModal();
  const { profile } = useManageAccount();
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const userAgent = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  const isSafari = /Safari/i.test(userAgent) && !/Chrome/i.test(userAgent);

  useListenPaymentCompleted(async (data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      if (isIOS && isSafari) {
        await dispatch(authAsyncActions.getProfile());
        await dispatch(modalSliceActions.shiftFromQueue());
        dispatch(accessibilityActions.setLoading(false));

        window.location.href = "/?forceReload=1";
      }
      shift();
      setTimeout(() => {
        window.close();
      }, 500);
    }
  });

  useEffect(() => {
    if (isIOS && isSafari) {
      dispatch(accessibilityActions.setLoading(true));
    }

    const channel = new BroadcastChannel(BROADCAST_CHANNELS.PAYMENT.SUCCESS);
    channel.postMessage({
      type: PAYMENT_MESSAGE_TYPES.SUCCESS,
      timestamp: Date.now(),
    });

    return () => {
      channel.close();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        {t("payment.payment-successful")} 🎉
      </h1>
      <p className="text-gray-700">{t("payment.thanks-for-your-purchase")}</p>
      <AppButton onClick={() => (window.location.href = "/")} className="mt-2">
        {t("payment.go-home-now")}
      </AppButton>
    </div>
  );
}
