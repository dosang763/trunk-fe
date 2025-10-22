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
import {
  getTitleTruncationStyles,
  getTitleTruncationStylesMobile,
} from "@/utils/titleTruncation";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import Tooltip from "@/components/base/Tooltip";
import { useState } from "react";
import { calcOriginalPrice } from "./SubscriptionItem";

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
  subheader,
  className,
  duration,
  isCallingPopup = false,
  pricePerDuration,
  onHandleClickSelectPlan,
  originalPrice,
}: Props) => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(768);
  const { languageCurrency } = useAccessibility();
  const { isLoading, subscriptionPlanId } = useSubscription();
  const { isActiveMyPlan } = useAppSelector((state) => state.auth);
  const isCurrent = subscriptionPlanId === id;
  const [showTooltip, setShowTooltip] = useState(false);
  const [showNameTooltip, setShowNameTooltip] = useState(false);
  const [showSubheaderTooltip, setShowSubheaderTooltip] = useState(false);

  const periodText =
    periodType === "D"
      ? `${period} ${t("subscription.day")}${
          period > 1 ? t("subscription.s") : ""
        }`
      : `${period} ${t("subscription.month")}${
          period > 1 ? t("subscription.s") : ""
        }`;
  const monthlyPrice = price / duration;

  const disabled = isCurrent || isLoading || isActiveMyPlan;

  return (
    <div
      className={classNames(
        "relative rounded-[12px] border bg-white dark:bg-primary2 cursor-pointer border-secondary/30 dark:border-neutral-gray8/30",
        isThreeMonths && "!border-red-500 !border-[2px]",
        (disabled || isCallingPopup) && "opacity-60 !cursor-not-allowed",
        className
      )}
      onClick={() =>
        (!disabled || !isCallingPopup) &&
        onHandleClickSelectPlan &&
        onHandleClickSelectPlan(id, currency)
      }
    >
      {isThreeMonths && (
        <span className="absolute -top-[7px] left-[-2px] z-[2] text-[13px] font-bold leading-full border border-primary2 rounded-sm bg-gradient text-[#0C0C0D] px-2 py-[2px]">
          {t("subscription.popular")}
        </span>
      )}
      <div className="flex items-center">
        <div className="flex-1 px-[13px] sm:px-5 justify-center h-[52px]">
          {isMobile ? (
            <Tooltip
              message={`${subheader} ${
                duration > 1
                  ? t("modal-subscription.months")
                  : t("modal-subscription.month")
              }`}
              visible={showNameTooltip}
              containerClassName="!flex justify-center items-center"
            >
              <div
                className="font-bold text-[18px] text-gray-900 dark:text-white relative text-center leading-[24px]"
                style={isMobile ? getTitleTruncationStyles(1) : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNameTooltip(!showNameTooltip);
                }}
              >
                {/* {name || periodText} */}
                {subheader}{" "}
                {duration > 1
                  ? t("modal-subscription.months")
                  : t("modal-subscription.month")}
              </div>
            </Tooltip>
          ) : (
            <Tooltip
              message={`${subheader} ${
                duration > 1
                  ? t("modal-subscription.months")
                  : t("modal-subscription.month")
              }`}
              visible={showNameTooltip}
              containerClassName="!flex justify-center items-center"
            >
              <div
                className="font-bold text-[18px] text-gray-900 dark:text-white relative text-center cursor-pointer max-w-[172px] overflow-hidden whitespace-nowrap text-ellipsis"
                style={isMobile ? getTitleTruncationStyles(1) : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNameTooltip(!showNameTooltip);
                }}
              >
                {subheader}{" "}
                {duration > 1
                  ? t("modal-subscription.months")
                  : t("modal-subscription.month")}
              </div>
            </Tooltip>
          )}

          {subheader && (
            <div className="mt-[3px] relative text-center">
              {isMobile ? (
                <Tooltip
                  message={
                    <>
                      <span className="line-through">
                        {getCurrencySymbol(languageCurrency as Currency)}
                        {formatSmartNumber(originalPrice)}
                      </span>
                      <span
                        className={classNames("ml-1.5 text-primary", {
                          "text-primary": isPopular || isThreeMonths,
                        })}
                      >
                        {getCurrencySymbol(languageCurrency as Currency)}
                        {formatSmartNumber(price)}
                      </span>
                    </>
                  }
                  visible={showSubheaderTooltip}
                  containerClassName="!flex justify-center items-center mt-[4px]"
                >
                  <div
                    style={
                      isMobile ? getTitleTruncationStylesMobile(1) : undefined
                    }
                    className="flex justify-center items-center px-4 sm:px-5 h-[24px] py-[4px]  rounded-full bg-tertiary/8 dark:bg-tertiary/18 text-secondary/60 dark:text-neutral-gray8/60 text-[12px] font-medium cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowSubheaderTooltip(!showSubheaderTooltip);
                    }}
                  >
                    <span className="line-through">
                      {getCurrencySymbol(languageCurrency as Currency)}
                      {formatSmartNumber(originalPrice)}
                    </span>
                    <span
                      className={classNames("ml-1.5 text-primary", {
                        "text-primary": isPopular || isThreeMonths,
                      })}
                    >
                      {getCurrencySymbol(languageCurrency as Currency)}
                      {formatSmartNumber(price)}
                    </span>
                  </div>
                </Tooltip>
              ) : (
                <span className="inline-flex items-center justify-center h-6 px-4 rounded-full bg-tertiary/8 dark:bg-tertiary/18 text-secondary/60 dark:text-neutral-gray8/60 text-[12px] font-medium cursor-pointer">
                  <span className="line-through">
                    {getCurrencySymbol(languageCurrency as Currency)}
                    {formatSmartNumber(originalPrice)}
                  </span>
                  <span
                    className={classNames("ml-1.5 text-primary", {
                      "text-primary": isPopular || isThreeMonths,
                    })}
                  >
                    {getCurrencySymbol(languageCurrency as Currency)}
                    {formatSmartNumber(price)}
                  </span>
                </span>
              )}
            </div>
          )}
        </div>
        <div
          className={classNames(
            "relative w-1/2 sm:w-[165px] h-[90px] flex items-center  rounded-r-[12px] justify-center",
            isThreeMonths
              ? "bg-[#FFE9E9] dark:bg-tertiary/18"
              : "bg-tertiary/8 dark:bg-tertiary/18"
          )}
        >
          <div className="text-center">
            {discountRate && (
              <div className="bg-red-500 text-white text-[16px] font-extrabold px-2 py-0.5 rounded inline-block">
                {discountRate}% OFF
              </div>
            )}
            <div className="text-red-500 font-semibold text-[14px] mt-[4px]">
              {getCurrencySymbol(languageCurrency as Currency)}{" "}
              {formatSmartNumber(pricePerDuration)}/month
            </div>
          </div>
        </div>
      </div>
      {/* Full-row click, same behavior contract as SubscriptionItem */}
      {/* <button
        className="absolute inset-0 z-[1] outline-none focus:ring-0 cursor-pointer"
        onClick={() =>
          !disabled &&
          onHandleClickSelectPlan &&
          onHandleClickSelectPlan(id, currency)
        }
        disabled={disabled}
        aria-label={t("subscription.select-plan")}
      /> */}
    </div>
  );
};

export default CompactSubcriptionItem;
