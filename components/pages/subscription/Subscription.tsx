"use client";

import Star1Icon from "@/public/icons/Star1.svg";
import Star3Icon from "@/public/icons/Star3.svg";
import StarLargeIcon from "@/public/icons/StarLarge.svg";
import Pickyourplan3x from "@/public/images/pickyourplan3x.png";
import TPick from "@/public/images/T-Pick.png";
import TPlan from "@/public/images/T-Plan.png";
import TYour from "@/public/images/T-Your.png";

import { toastError, toastSuccess } from "@/components/base/Toast";
import {
  BROADCAST_CHANNELS,
  PAYMENT_MESSAGE_TYPES,
} from "@/constants/broadcast_channels";
import useAuth from "@/hooks/useAuth";
import {
  IResponsePayment,
  useListenPaymentCompleted,
} from "@/hooks/useListenPaymentCompleted";
import useSubscription from "@/hooks/useSubscription";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import useManageAccount from "../my-account/hooks/useManageAccount";
import SubscriptionItem, { ISubscriptionItemProps } from "./SubscriptionItem";

const Subscription = () => {
  const {
    subscriptionPlansData,
    getAllSubscription,
    registerSubscription,
    setIsLoading,
  } = useSubscription();
  const { profile } = useManageAccount();
  const [isPaying, setIsPaying] = useState(false);
  const [isSynPaying, setIsSynPaying] = useState(false);
  const [isCallingPopup, setIsCallingPopup] = useState(false);
  const { isAuth } = useAuth();
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const [popup, setPopup] = useState<Window | null>(null);
  const paymentStartedRef = useRef(false);
  const isSynPayingRef = useRef(false);

  const list = subscriptionPlansData
    // .sort((a, b) => a.duration - b.duration)
    .map((i) => ({
      ...i,
      periodType: "M",
      period: i.duration,
      descriptionList: i.description?.split("\n"),
      isPopular: i.duration === 3, // Set popular for 3 months (90 days)
      isThreeMonths: i.duration === 3, // Add flag for 3 months
      isSaleOff: i.duration === 3,
    })) as ISubscriptionItemProps[];

  useEffect(() => {
    getAllSubscription();
  }, [getAllSubscription]);

  const openPopup = (url: string) => {
    setIsPaying(true);
    paymentStartedRef.current = true;
    const userAgent = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
    const isSafari =
      /Safari/i.test(userAgent) &&
      !/CriOS/i.test(userAgent) &&
      !/FxiOS/i.test(userAgent);

    if (isSafari && isIOS) {
      window.location.href = url;
      return;
    }

    if (isIOS) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      // On iOS, new tab cannot be monitored; rely on focus/visibility fallback
      return;
    }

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
          setIsPaying(false);
          setIsLoading(false);
          paymentStartedRef.current = false;
        }
      }, 1000);
    }

    // Safety timeout: auto-clear if user closes external tab without callback
    setTimeout(() => {
      if (paymentStartedRef.current && !isSynPayingRef.current) {
        setIsPaying(false);
        setIsLoading(false);
        paymentStartedRef.current = false;
      }
    }, 120000); // 2 minutes
  };

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      setIsPaying(false);
      setIsSynPaying(false);
      dispatch(authAsyncActions.getProfile());
      dispatch(modalSliceActions.shiftFromQueue());
      setPopup(null);
      toastSuccess(t("payment.payment-successful"));
      if (popup && !popup.closed) {
        popup.close();
      }
    }
  });

  useEffect(() => {
    const failureChannel = new BroadcastChannel(
      BROADCAST_CHANNELS.PAYMENT.FAILURE
    );
    const successChannel = new BroadcastChannel(
      BROADCAST_CHANNELS.PAYMENT.SUCCESS
    );

    successChannel.onmessage = (event) => {
      if (event.data?.type === PAYMENT_MESSAGE_TYPES.SUCCESS) {
        // dispatch(authAsyncActions.getProfile());
        setIsSynPaying(true);
        setPopup(null);
        if (popup && !popup.closed) {
          popup.close();
        }
        toastSuccess(t("payment.payment-is-being-verified"));
        return;
      }
    };

    failureChannel.onmessage = (event) => {
      if (event.data?.type === PAYMENT_MESSAGE_TYPES.FAILURE) {
        setIsPaying(false);
        dispatch(authAsyncActions.getProfile());
        setPopup(null);
        toastError(t("payment.payment-failed"));
        if (popup && !popup.closed) {
          popup.close();
        }
      } else if (event.data?.type === PAYMENT_MESSAGE_TYPES.CANCELLED) {
        setIsPaying(false);
        dispatch(authAsyncActions.getProfile());
        setPopup(null);
        if (popup && !popup.closed) {
          popup.close();
        }
      }
    };

    return () => {
      failureChannel.close();
      successChannel.close();
    };
  }, [dispatch, popup, t]);

  const onHandleClickSelectPlan = useCallback(
    async (id: number, currency: string) => {
      setIsCallingPopup(true);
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
            planId: id,
            paymentMethod: "paypal",
            currency,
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
      } finally {
        setIsCallingPopup(false);
      }
    },
    [isAuth, registerSubscription, dispatch]
  );

  useEffect(() => {
    isSynPayingRef.current = isSynPaying;
  }, [isSynPaying]);

  // Fallback to clear loading when user returns focus (external tab closed)
  useEffect(() => {
    const onFocus = () => {
      if (paymentStartedRef.current && !isSynPayingRef.current) {
        setIsPaying(false);
        setIsLoading(false);
        paymentStartedRef.current = false;
      }
    };

    const onVisibilityChange = () => {
      if (
        !document.hidden &&
        paymentStartedRef.current &&
        !isSynPayingRef.current
      ) {
        setIsPaying(false);
        setIsLoading(false);
        paymentStartedRef.current = false;
      }
    };

    const onPageShow = () => {
      // Handles Safari/iOS back-forward cache when returning from external page
      if (paymentStartedRef.current && !isSynPayingRef.current) {
        setIsPaying(false);
        setIsLoading(false);
        paymentStartedRef.current = false;
      }
    };

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  useEffect(() => {
    if (isPaying || isSynPaying) {
      dispatch(accessibilityActions.setLoading(true));
    } else {
      dispatch(accessibilityActions.setLoading(false));
    }
  }, [isPaying, isSynPaying, dispatch]);

  return (
    <div
      className={classNames("min-h-screen bg-primary2 text-white", {
        "overflow-hidden h-full": isPaying,
      })}
    >
      <div className="container max-w-6xl1 px-5 pt-[30px] mx-auto min-h-screen flex flex-col justify-around">
        <div className="pt-10 sm:pt-[30px] pb-[30px] sm:pb-[50px] relative flex items-center justify-center">
          <Star1Icon className="absolute right-[20%] -top-[10%] rotate-[58deg]" />
          <Star3Icon className="absolute left-[0%] -top-[10%] rotate-[58deg]" />
          <StarLargeIcon className="absolute right-[8%] top-[20%] rotate-[8deg]" />
          <div className="w-full lg:max-w-[738px] flex flex-col items-center justify-center mx-auto px-10 gap-5 z-[1]">
            <div className="md:hidden flex flex-col items-center gap-[5px] w-full max-w-full md:max-w-[50%] px-0 xs:px-16">
              <Image
                src={TPick.src}
                alt=""
                width={TPick.width}
                height={TPick.height}
              />
              <Image
                src={TYour.src}
                alt=""
                width={TYour.width}
                height={TYour.height}
              />
              <Image
                src={TPlan.src}
                alt=""
                width={TPlan.width}
                height={TPlan.height}
              />
            </div>
            <Image
              src={Pickyourplan3x.src}
              alt=""
              width={Pickyourplan3x.width}
              height={Pickyourplan3x.height}
              className="hidden md:block"
            />
            <h2 className="max-sm:text-lg font-bold text-center">
              {t("subscription.note")}
            </h2>
          </div>
        </div>
        <div className="">
          <div
            className={classNames(
              "p-5 sm:p-10 flex flex-col gap-2.5 text-center",
              {
                hidden: !list?.length,
              }
            )}
          >
            <div className="text-[24px] sm:text-[40px] leading-[28px] sm:leading-[34px] font-extrabold">
              {t("subscription.title")}
            </div>
            <span className="text-tiny leading-[130%] sm:text-sm sm:leading-5 font-medium text-neutral-gray8/60">
              {t("subscription.note1")}
            </span>
          </div>
          <div
            className={classNames(
              "lg:px-5 pt-0 sm:pt-[30px] pb-5 md:pb-10 flex flex-row justify-start flex-wrap gap-x-[30px] gap-y-5",
              {
                hidden: !list?.length,
                "justify-center!": list?.length < 4,
              }
            )}
          >
            {list?.map((i) => (
              <SubscriptionItem
                key={i.id}
                {...i}
                className="w-full md:w-[calc(100%/2-20px)] lg:w-[calc(100%/3-20px)]"
                isPopular={i.isPopular}
                onHandleClickSelectPlan={onHandleClickSelectPlan}
                isCallingPopup={isCallingPopup}
              />
            ))}
          </div>
          <div className="lg:px-5 pt-5 pb-[30px] lg:pb-[50px]">
            <div className="bg-tertiary/8 text-white/40 p-[10px] lg:p-[30px] rounded-[20px]">
              <ul className="list-disc list-inside">
                <li className="flex items-start gap-2 text-sm leading-5">
                  <span className="text-white/40">•</span>
                  {t("subscription.note2")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5">
                  <span className="text-white/40">•</span>
                  {t("subscription.note3")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5">
                  <span className="text-white/40">•</span>
                  {t("subscription.note4")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note5")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note6")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note7")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note8")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line pl-3">
                  <span className="text-white/40">-</span>
                  {t("subscription.note9")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line pl-3">
                  <span className="text-white/40">-</span>
                  {t("subscription.note10")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line pl-3">
                  <span className="text-white/40">-</span>
                  {t("subscription.note11")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note12")}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
