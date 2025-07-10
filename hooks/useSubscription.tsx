import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { subscriptionAsyncActions } from "@/stores/subscription/subscriptionSlice";
import { useCallback, useMemo } from "react";

const useSubscription = () => {
  const dispatch = useAppDispatch();
  const { subscriptionPlans, ...subscriptionState } = useAppSelector(
    (state) => state.subscription
  );
  const languageCurrency = "USD";
  const subscriptionPlansData = useMemo(() => {
    return subscriptionPlans.filter(
      (i) => i.currency.toLowerCase() === languageCurrency.toLowerCase()
    );
  }, [subscriptionPlans]);

  const getAllSubscriptionActive = useCallback(() => {
    dispatch(subscriptionAsyncActions.getAllSubscriptionActive());
  }, [dispatch]);
  return {
    ...subscriptionState,
    subscriptionPlansData,
    getAllSubscriptionActive,
  };
};

export default useSubscription;
