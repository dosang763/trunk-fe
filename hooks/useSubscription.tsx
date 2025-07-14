import { SubscriptionService } from "@/services/subscription/SubscriptionService";
import { TRegisterSubscriptionParams } from "@/services/subscription/SubscriptionService.type";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { subscriptionAsyncActions } from "@/stores/subscription/subscriptionSlice";
import { AxiosError } from "axios";
import { useCallback, useMemo, useState } from "react";
import useAuth from "./useAuth";
import useModal from "./useModal";
import { TRequestPage } from "@/services/type";

const useSubscription = () => {
  const dispatch = useAppDispatch();
  const { subscriptionPlans, ...subscriptionState } = useAppSelector(
    (state) => state.subscription
  );
  const { isAuth, getProfile, subscriptions } = useAuth();
  const { openModal } = useModal();
  const languageCurrency = "USD";
  const subscriptionPlansData = useMemo(() => {
    return subscriptionPlans.filter(
      (i) => i.currency.toLowerCase() === languageCurrency.toLowerCase()
    );
  }, [subscriptionPlans]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(1);
  const [total, setTotal] = useState(10);

  const subscriptionPlanId = subscriptions?.[0]?.subscriptionPlan?.id;
  const getAllSubscription = useCallback(() => {
    dispatch(
      subscriptionAsyncActions.getAllSubscriptionByCurrency(languageCurrency)
    );
  }, [dispatch]);
  const registerSubscription = useCallback(
    async (data: TRegisterSubscriptionParams) => {
      if (!isAuth) {
        openModal({
          type: "popup/login",
        });
        return;
      }
      setIsLoading(true);
      try {
        await SubscriptionService.registerSubscription(data);
        await getProfile();
      } catch (err) {
        if (err instanceof AxiosError) {
          console.log(err.response?.data.message);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [getProfile, isAuth, openModal]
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
  }, [dispatch, limit, page]);
  return {
    ...subscriptionState,
    subscriptionPlansData,
    isLoading,
    subscriptionPlanId,
    getAllSubscription,
    registerSubscription,
    getPaymentHistory,

    page,
    limit,
    total,
    setPage,
    setTotal,
  };
};

export default useSubscription;
