"use client";

import { toastError, toastSuccess } from "@/components/base/Toast";
import Skeleton from "@/components/common/Skeleton";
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
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useManageAccount from "../my-account/hooks/useManageAccount";
import CompactSubcriptionItem from "./CompactSubscriptionItem";
import { ISubscriptionItemProps } from "./SubscriptionItem";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useRouter } from "@/i18n/routing";

const CompactSubscription = () => {
  const {
    subscriptionPlansData,
    isLoadingSubscriptionPlans,
    // getAllSubscription,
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

  const router = useRouter();
  const [isMdDown] = useWindowResizeMobile(1025);

  // Build list exactly like Subscription.tsx
  const list = useMemo(
    () =>
      [...subscriptionPlansData]
        // .sort((a, b) => a.duration - b.duration)
        .map((i) => ({
          ...i,
          periodType: "M" as const,
          period: i.duration,
          descriptionList: i.description?.split("\n"),
          isPopular: i.duration === 3 || i.isPopular,
          isThreeMonths: i.duration === 3,
          isSaleOff: i.duration === 3,
          subheader: i.subheader,
        })) as ISubscriptionItemProps[],
    [subscriptionPlansData]
  );

  // useEffect(() => {
  //   getAllSubscription();
  // }, [getAllSubscription])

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

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      setIsPaying(false);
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
        // toastError(t("payment.payment-cancel"));
        if (popup && !popup.closed) {
          popup.close();
        }
      }
    };

    return () => {
      failureChannel.close();
    };
  }, [dispatch, popup, t]);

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

  const handleOpenSubscriptionModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    // if (!isMdDown) {
    //   dispatch(
    //     modalSliceActions.addToQueue({
    //       type: "popup/subscription",
    //     })
    //   );
    //   return;
    // } else {
    //   router.push("/subscription");
    //   return;
    // }

    return router.push("/subscription");
  };

  useEffect(() => {
    if (isPaying || isSynPaying) {
      dispatch(accessibilityActions.setLoading(true));
    } else {
      dispatch(accessibilityActions.setLoading(false));
    }
  }, [isPaying || isSynPaying]);

  return (
    <div className="w-full bg-white dark:bg-primary2 rounded-[16px] overflow-hidden">
      <div className="flex items-center justify-center px-6 pt-5 pb-4 pr-8">
        <h2 className="text-[20px] font-bold text-gray-900 dark:text-white">
          {t("modal-subscription.modal-select-plan")}
        </h2>
      </div>

      <div className="pt-1 pb-2 flex flex-col gap-[15px]">
        <Skeleton
          loading={isLoadingSubscriptionPlans}
          items={
            <>
              <div className="pt-1 pb-2 flex flex-col gap-[15px]">
                {[0, 1, 2].map((_, index) => (
                  <div
                    key={index}
                    className="w-full relative border bg-neutral-gray4  dark:bg-secondary2 cursor-pointer border-secondary/30 dark:border-neutral-gray8/30 rounded-[12px] h-[95px]"
                  ></div>
                ))}
              </div>
            </>
          }
        >
          {list.slice(0, 3).map((i, index) => (
            <CompactSubcriptionItem
              key={i.id}
              {...i}
              className="rounded-[12px]"
              onHandleClickSelectPlan={onHandleClickSelectPlan}
              isCallingPopup={isCallingPopup}
            />
          ))}
        </Skeleton>
      </div>

      <div className="px-6 pb-2 pt-3 text-center pr-8">
        <button
          className="text-primary2 dark:text-white  underline text-sm font-medium"
          onClick={handleOpenSubscriptionModal}
        >
          {t("modal-subscription.modal-explore-subscription")}
        </button>
      </div>
    </div>
  );
};

export default CompactSubscription;
