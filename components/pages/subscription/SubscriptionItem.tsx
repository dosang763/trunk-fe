"use client";

import BGAroundIcon from "@/public/icons/bg-around.svg";
import Check20Icon from "@/public/icons/check20.svg";

import AppButton from "@/components/base/AppButton";
import { toastSuccess } from "@/components/base/Toast";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import useSubscription from "@/hooks/useSubscription";
import { ISubscriptionPlan } from "@/services/subscription/SubscriptionService.type";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import {
  BROADCAST_CHANNELS,
  PAYMENT_ACTIONS,
  PAYMENT_MESSAGE_TYPES,
} from "@/constants/broadcast_channels";
import {
  IResponsePayment,
  useListentPaymentCompleted,
} from "@/hooks/useListentPaymentCompleted";

export interface ISubscriptionItemProps extends ISubscriptionPlan {
  descriptionList?: string[];
  periodType?: "D" | "M";
  period?: number;
  isSaleOff?: boolean;
  className?: string;
  isPopular: boolean;
  isThreeMonths?: boolean; // Add this prop
}

const SubscriptionItem = ({
  isPopular,
  isThreeMonths, // Add this prop
  descriptionList,
  name,
  periodType,
  period = 0,
  price,
  isSaleOff,
  className,
  ...rest
}: ISubscriptionItemProps) => {
  const { shift } = useModal();
  const { isActiveMyPlan } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { isLoading, subscriptionPlanId, registerSubscription, setIsLoading } =
    useSubscription();
  const [popup, setPopup] = useState<Window | null>(null);
  const { isAuth, loginInfo } = useAuth();
  const isCurrent = subscriptionPlanId === rest.id;

  const openPopup = (url: string) => {
    const left = window.innerWidth / 2 - 250;
    const top = window.innerHeight / 2 - 250;

    const newPopup = window.open(
      url,
      "paymentPopup",
      `width=600,height=600,top=${top},left=${left}`
    );

    setPopup(newPopup);

    if (newPopup) {
      const checkPopup = setInterval(() => {
        if (newPopup.closed) {
          clearInterval(checkPopup);
          setPopup(null);
          setIsLoading(false);
        }
      }, 1000);
    }
  };

  useListentPaymentCompleted((data: IResponsePayment) => {
    if (data) {
      dispatch(authAsyncActions.getProfile());
      shift();
      setPopup(null);
      toastSuccess(t("payment.payment-successful"));
      if (popup && !popup.closed) {
        popup.close();
      }
    }
  });

  // useEffect(() => {
  //   const channel = new BroadcastChannel(BROADCAST_CHANNELS.PAYMENT.SUCCESS);

  //   const handleMessage = (event: MessageEvent) => {
  //     if (
  //       event.data.type === PAYMENT_MESSAGE_TYPES.SUCCESS &&
  //       event.data.action === PAYMENT_ACTIONS.CLOSE_MODAL
  //     ) {
  //       dispatch(authAsyncActions.getProfile());
  //       setTimeout(() => {
  //         shift();
  //         setPopup(null);
  //         if (popup && !popup.closed) {
  //           toastSuccess(t("payment.payment-successful"));
  //           popup.close();
  //         }
  //       }, 3000);
  //     }
  //   };

  //   channel.addEventListener("message", handleMessage);

  //   return () => {
  //     channel.removeEventListener("message", handleMessage);
  //     channel.close();
  //   };
  // }, [shift, popup, dispatch, t]);

  const onHandleClick = async () => {
    try {
      if (!isAuth) {
        dispatch(modalSliceActions.shiftFromQueue());
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/login",
          })
        );
      } else {
        const res = await registerSubscription({
          planId: rest.id,
          paymentMethod: "paypal",
          currency: rest.currency,
        });

        const approvalUrl = res?.data?.data?.approvalUrl;
        if (approvalUrl) {
          openPopup(approvalUrl);
        } else {
          console.error("Approval URL not found");
        }
      }
    } catch (error) {
      console.error("Error registering subscription:", error);
    }
  };

  return (
    <div
      className={classNames(
        "bg-tertiary/8 hover:bg-primary2/10 border border-white/10 overflow-hidden rounded-[20px]",
        isPopular && "border-primary!",
        className
      )}
    >
      <div className="flex flex-row items-start justify-between px-[30px] py-[26px] border-b border-neutral-gray3/25">
        <h2 className="font-bold">{name}</h2>
        {isThreeMonths && (
          <div className="px-2.5 py-[5px] text-[13px] font-bold leading-full border border-primary2 rounded-sm bg-gradient text-[#0C0C0D]">
            {t("subscription.popular")}
          </div>
        )}
      </div>
      <div className="px-[30px] py-[30px]">
        <div className="flex flex-row items-start justify-between">
          <div>
            <div
              className={classNames("font-semibold text-[32px] leading-full", {
                "text-primary": isPopular || isThreeMonths,
              })}
            >
              ${price}
            </div>
            <div className="font-medium text-lg leading-full text-white/40 mt-[5px]">
              ${price}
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
          {isSaleOff && (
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
                  50%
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
          // disabled={isCurrent || isLoading || isActiveMyPlan}
          onClick={onHandleClick}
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
