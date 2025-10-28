"use client";

import BGAroundIcon from "@/public/icons/bg-around.svg";
import Check20Icon from "@/public/icons/check20.svg";

import AppButton from "@/components/base/AppButton";
import { Currency } from "@/constants/enum";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import useSubscription from "@/hooks/useSubscription";
import { ISubscriptionPlan } from "@/services/subscription/SubscriptionService.type";
import { formatSmartNumber } from "@/utils/FormatNumber";
import { getCurrencySymbol } from "@/utils/utils";
import classNames from "classnames";
import { useTranslations } from "next-intl";

export const calcOriginalPrice = (
  discountedPrice: number,
  discountRate: number
): number => {
  if (discountRate === 0) return discountedPrice;
  return discountedPrice / (1 - discountRate / 100);
};

export interface ISubscriptionItemProps extends ISubscriptionPlan {
  descriptionList?: string[];
  periodType?: "D" | "M";
  period?: number;
  isSaleOff?: boolean;
  className?: string;
  isPopular: boolean;
  isThreeMonths?: boolean;
  onHandleClickSelectPlan?: (id: number, currency: string) => void;
  isCallingPopup?: boolean;
}

const SubscriptionItem = ({
  isPopular,
  isThreeMonths,
  descriptionList,
  name,
  periodType,
  period = 0,
  price,
  discountRate,
  isSaleOff,
  className,
  onHandleClickSelectPlan,
  isCallingPopup = false,
  originalPrice,
  pricePerDuration,
  ...rest
}: ISubscriptionItemProps) => {
  const { isActiveMyPlan } = useAuth();
  const { languageCurrency } = useAccessibility();
  const t = useTranslations("common");
  const { isLoading, subscriptionPlanId } = useSubscription();
  const isCurrent = subscriptionPlanId === rest.id;

  return (
    <div
      className={classNames(
        "bg-tertiary/8 hover:bg-primary2/10 border border-white/10 overflow-hidden rounded-[20px]",
        isPopular && "border-primary!",
        className
      )}
    >
      <div className="flex flex-row items-start justify-between px-[15px] py-[15px] lg:px-[30px] lg:py-[26px] border-b border-neutral-gray3/25">
        <h2 className="font-bold">{name}</h2>
        {isThreeMonths && (
          <div className="px-2.5 py-[5px] text-[13px] font-bold leading-full border border-primary2 rounded-sm bg-gradient text-[#0C0C0D]">
            {t("subscription.popular")}
          </div>
        )}
      </div>
      <div className="px-[15px] py-[15px] lg:px-[30px] lg:py-[30px]">
        <div className="flex flex-row items-start justify-between">
          <div>
            <div
              className={classNames("font-semibold text-[32px] leading-full", {
                "text-primary": isPopular || isThreeMonths,
              })}
            >
              {getCurrencySymbol(languageCurrency as Currency)}
              {formatSmartNumber(price)}
              <span className="text-base ml-1.5 font-normal">
                ({getCurrencySymbol(languageCurrency as Currency)}
                {pricePerDuration} / {t("subscription.month")})
              </span>
            </div>
            <div className="font-medium text-lg leading-full text-white/40 mt-[5px] line-through">
              {getCurrencySymbol(languageCurrency as Currency)}
              {formatSmartNumber(originalPrice)}
            </div>
            <div className="font-medium text-tiny leading-[130%] text-white/40 mt-2.5">
              {t("subscription.billed-every")}{" "}
              {`${period} ${
                periodType === "D"
                  ? t("subscription.day")
                  : t("subscription.month")
              }${period > 1 ? t("subscription.s") : ""}`}
            </div>
          </div>
          {discountRate && (
            <div className="relative">
              <BGAroundIcon
                className={classNames("text-white", {
                  "text-primary!": isPopular,
                })}
              />
              <span className="flex flex-col items-center justify-center gap-1 absolute top-0 left-0 w-full h-full">
                <span
                  className={classNames(
                    "text-lg leading-full font-extrabold text-primary",
                    {
                      "text-white!": isPopular,
                    }
                  )}
                >
                  {discountRate}%
                </span>
                <span
                  className={classNames(
                    "text-tiny leading-full font-extrabold text-primary",
                    {
                      "text-white!": isPopular,
                    }
                  )}
                >
                  OFF
                </span>
              </span>
            </div>
          )}
        </div>
        <AppButton
          className={classNames("w-full mt-[50px]", {
            "text-neutral-gray8/30!": isCurrent,
            "!bg-red !text-white": isThreeMonths,
          })}
          variant={isPopular || isCurrent ? "contained" : "plain"}
          color={isPopular && !isCurrent ? "primary" : "tertiary"}
          disabled={isCurrent || isLoading || isActiveMyPlan || isCallingPopup}
          onClick={() =>
            onHandleClickSelectPlan &&
            onHandleClickSelectPlan(rest.id, rest.currency)
          }
        >
          {t("subscription.select-plan")}
        </AppButton>
        <div className="mt-[30px]">
          <ul className="list-disc list-inside text-sm leading-5">
            {descriptionList?.map((item, index) => (
              <li
                key={item + index}
                className="flex items-start gap-2 font-normal text-white/70"
              >
                <Check20Icon className="text-white/40" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionItem;
