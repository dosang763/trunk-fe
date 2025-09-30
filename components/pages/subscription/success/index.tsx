"use client";

import { BROADCAST_CHANNELS, PAYMENT_MESSAGE_TYPES } from "@/constants/broadcast_channels";
import {
  IResponsePayment,
  useListentPaymentCompleted,
} from "@/hooks/useListentPaymentCompleted";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function SubscriptionSuccessPage() {
  const { shift } = useModal();
  const t = useTranslations("common");

  useListentPaymentCompleted((data: IResponsePayment) => {
    if (data) {
      shift();
      setTimeout(() => {
        window.close();
      }, 500);
    }
  });

  useEffect(() => {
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
    </div>
  );
}
