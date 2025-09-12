"use client";

import {
  BROADCAST_CHANNELS,
  PAYMENT_ACTIONS,
  PAYMENT_MESSAGE_TYPES,
} from "@/constants/broadcast_channels";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { shift } = useModal();
  const t = useTranslations("common");

  useEffect(() => {
    const channel = new BroadcastChannel(BROADCAST_CHANNELS.PAYMENT.SUCCESS);

    channel.postMessage({
      type: PAYMENT_MESSAGE_TYPES.SUCCESS,
      action: PAYMENT_ACTIONS.CLOSE_MODAL,
    });

    shift();

    setTimeout(() => {
      channel.close();
    }, 1000);

    return () => {
      channel.close();
    };
  }, [shift]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        {t("payment.payment-successful")} 🎉
      </h1>
      <p className="text-gray-700">{t("payment.thanks-for-your-purchase")}</p>
      <p className="text-sm text-gray-500 mt-2">{t("payment.redirecting")}</p>
    </div>
  );
}
