import { SubscriptionService } from "@/services/subscription/SubscriptionService";
import { TRegisterSubscriptionParams } from "@/services/subscription/SubscriptionService.type";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import {
  subscriptionActions,
  subscriptionAsyncActions,
} from "@/stores/subscription/subscriptionSlice";
import { useCallback, useMemo, useState } from "react";
import useAuth from "./useAuth";
import useModal from "./useModal";
import { TRequestPage } from "@/services/type";
import useAccessibility from "./useAccessibility";
import { toastError } from "@/components/base/Toast";
import { useListenCancelRefundPayment } from "./useListenCancelRefundPayment";
import {
  IResponsePayment,
  useListenPaymentCompleted,
} from "./useListenPaymentCompleted";

const useSubscription = () => {
  const dispatch = useAppDispatch();
  const {
    subscriptionPlans,
    isLoadingSubscriptionPlans,
    ...subscriptionState
  } = useAppSelector((state) => state.subscription);
  const { isAuth, subscriptions, profile } = useAuth();
  const { openModal } = useModal();
  const { languageCurrency } = useAccessibility();
  const subscriptionPlansData = useMemo(() => {
    return subscriptionPlans.filter((i) => i.status === "active");
  }, [languageCurrency, subscriptionPlans]);
  const [isLoadingFetch, setIsLoadingFetch] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const subscriptionPlanId = subscriptions?.[0]?.subscriptionPlan?.id;

  const getAllSubscription = useCallback(() => {
    if (languageCurrency) {
      setIsLoadingFetch(true);
      dispatch(subscriptionAsyncActions.getAllSubscriptionByCurrency())
        .unwrap()
        .finally(() => setIsLoadingFetch(false));
    }
  }, [dispatch, languageCurrency]);

  const registerSubscription = useCallback(
    async (data: TRegisterSubscriptionParams) => {
      if (!isAuth) {
        openModal({
          type: "popup/login",
        });
        return;
      }
      setIsLoading(true);
      return await SubscriptionService.registerSubscription(data)
        .catch((err) => {
          setIsLoading(false);
          toastError(err.response?.data?.message);
          throw err;
        })
        .finally(() => setIsLoading(false));
    },
    [isAuth, openModal]
  );

  const getPaymentHistory = useCallback(async () => {
    const params: TRequestPage = {
      page,
      limit,
    };
    const data = await dispatch(
      subscriptionAsyncActions.getHistorySubscription(params)
    ).unwrap();

    setTotal(data.total);
    setTotalPages(data.totalPages);
  }, [dispatch, limit, page]);

  const resetSubsccriptionPlan = useCallback(() => {
    dispatch(subscriptionActions.resetSubscriptionPlans());
  }, [dispatch]);

  useListenCancelRefundPayment((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getPaymentHistory();
    }
  });

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getPaymentHistory();
    }
  });

  return {
    ...subscriptionState,
    subscriptionPlansData,
    isLoadingSubscriptionPlans,
    isLoading,
    setIsLoading,
    isLoadingFetch,
    subscriptionPlanId,
    getAllSubscription,
    registerSubscription,
    getPaymentHistory,
    resetSubsccriptionPlan,

    page,
    limit,
    total,
    setPage,
    setTotal,
    totalPages,
  };
};

export default useSubscription;
