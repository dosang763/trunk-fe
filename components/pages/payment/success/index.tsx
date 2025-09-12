"use client";

import AppButton from "@/components/base/AppButton";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const t = useTranslations("common");

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 15000);
    return () => clearTimeout(timer);
  }, [router]);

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
