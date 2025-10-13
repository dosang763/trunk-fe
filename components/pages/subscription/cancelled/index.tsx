"use client";

import AppButton from "@/components/base/AppButton";
import {
  BROADCAST_CHANNELS,
  PAYMENT_MESSAGE_TYPES,
} from "@/constants/broadcast_channels";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { useAppDispatch } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function SubscriptionCancelledPage() {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(accessibilityActions.setLoading(false));
    const channel = new BroadcastChannel(BROADCAST_CHANNELS.PAYMENT.FAILURE);
    channel.postMessage({
      type: PAYMENT_MESSAGE_TYPES.CANCELLED,
      timestamp: Date.now(),
    });

    return () => {
      channel.close();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <h1 className="text-2xl font-bold text-warning mb-4">
        {t("payment.payment-cancelled")}
      </h1>
      <AppButton onClick={() => (window.location.href = "/")} className="mt-2">
        {t("payment.go-home-now")}
      </AppButton>
    </div>
  );
}
