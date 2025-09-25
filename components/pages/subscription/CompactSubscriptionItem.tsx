"use client";

import classNames from "classnames";
import { useTranslations } from "next-intl";
import { getCurrencySymbol } from "@/utils/utils";
import { Currency } from "@/constants/enum";
import { formatSmartNumber } from "@/utils/FormatNumber";
import useAccessibility from "@/hooks/useAccessibility";
import { ISubscriptionItemProps } from "./SubscriptionItem";
import useSubscription from "@/hooks/useSubscription";
import { useAppSelector } from "@/stores/hook";

type Props = ISubscriptionItemProps & {
  className?: string;
};

const CompactSubcriptionItem = ({
  id,
  currency,
  isThreeMonths,
  name,
  periodType,
  period = 0,
  price,
  discountRate,
  isPopular,
  className,
  onHandleClickSelectPlan,
}: Props) => {
  const t = useTranslations("common");
  const { languageCurrency } = useAccessibility();
  const { isLoading, subscriptionPlanId } = useSubscription();
  const { isActiveMyPlan } = useAppSelector((state) => state.auth);
  const isCurrent = subscriptionPlanId === id;

  const discountText = isThreeMonths ? "33% OFF" : period === 6 ? "50% OFF" : "";
  const periodText =
    periodType === "D"
      ? `${period} ${t("subscription.day")}${period > 1 ? t("subscription.s") : ""}`
      : `${period} ${t("subscription.month")}${period > 1 ? t("subscription.s") : ""}`;
  const monthlyPrice = price - (price * discountRate) / 100;

  const disabled = isCurrent || isLoading || isActiveMyPlan;

  return (
    <div
      className={classNames(
        "relative rounded-[12px] border bg-gray-50 dark:bg-gray-900",
        isThreeMonths ? "border-red-500" : "border-gray-200",
        disabled && "opacity-60 cursor-not-allowed",
        className
      )}
    >
      {isThreeMonths && (
        <span className="absolute -top-2 left-3 z-[2] text-[12px] font-bold leading-full border border-primary2 rounded-sm bg-gradient text-[#0C0C0D] px-2 py-[2px]">
          {t("subscription.popular")}
        </span>
      )}

      <div className="flex items-stretch">
        <div className="flex-1 px-5 py-4">
          <div className="font-semibold text-[16px] text-gray-900 dark:text-white">
            {name || periodText}
          </div>
          {isThreeMonths && (
            <div className="mt-2">
              <span className="inline-flex items-center h-6 px-4 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs">
                2+1 months
              </span>
            </div>
          )}
        </div>
        <div
          className={classNames(
            "relative w-[150px] flex items-center justify-end pr-4 rounded-r-[12px]",
            isThreeMonths ? "bg-[#FFE9E9]" : "bg-gray-100 dark:bg-gray-800"
          )}
        >
          <div className="text-right">
            {discountText && (
              <div className="bg-red-500 text-white text-[11px] font-extrabold px-2 py-0.5 rounded mb-1 inline-block">
                {discountText}
              </div>
            )}
            <div className="text-red-500 font-semibold text-sm">
              {getCurrencySymbol(languageCurrency as Currency)} {formatSmartNumber(monthlyPrice)}/month
            </div>
          </div>
        </div>
      </div>

      {/* Full-row click, same behavior contract as SubscriptionItem */}
      <button
        className="absolute inset-0 z-[1] outline-none focus:ring-0"
        onClick={() =>
          !disabled && onHandleClickSelectPlan && onHandleClickSelectPlan(id, currency)
        }
        disabled={disabled}
        aria-label={t("subscription.select-plan")}
      />
    </div>
  );
};

export default CompactSubcriptionItem;
