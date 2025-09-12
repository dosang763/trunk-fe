"use client";

import AppButton from "@/components/base/AppButton";
import useModal from "@/hooks/useModal";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { shift } = useModal();
  const t = useTranslations("common");

  useEffect(() => {
    const channel = new BroadcastChannel("payment_success_channel");

    channel.postMessage({
      type: "PAYMENT_SUCCESS",
      action: "CLOSE_MODAL",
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
      <AppButton
        className={classNames(" mt-[50px] !bg-red !text-white")}
        onClick={() => router.push("/")}
      >
        {t("payment.go-home-now")}
      </AppButton>
    </div>
  );
}
