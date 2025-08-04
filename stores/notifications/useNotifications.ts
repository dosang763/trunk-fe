import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../hook";
import {
  notificationActions,
  notificationAsyncActions,
} from "./notificationsSlice";
import {
  TNotificationSystemDetailParams,
  TNotificationSystemParams,
} from "./NotificationsService.type";

const useNotifications = () => {
  const dispatch = useAppDispatch();
  const notificationState = useAppSelector((state) => state.notification);
  const { notificationSystemFilter } = notificationState;

  const fetchNotificationsSystemList = useCallback(() => {
    return dispatch(
      notificationAsyncActions.getNotificationsSystemList({
        page: notificationSystemFilter.page,
        limit: notificationSystemFilter.limit,
      })
    );
  }, [dispatch, notificationSystemFilter]);
  const fetchNotificationsSystemDetail = useCallback(
    (params: TNotificationSystemDetailParams) => {
      return dispatch(
        notificationAsyncActions.getNotificationsSystemDetail(params)
      );
    },
    [dispatch]
  );
  const updateFilters = useCallback(
    (data: Partial<TNotificationSystemParams>) => {
      dispatch(
        notificationActions.setFilter({
          ...notificationSystemFilter,
          ...data,
        })
      );
    },
    [dispatch, notificationSystemFilter]
  );
  const resetNotificationSystemDetailState = useCallback(() => {
    dispatch(notificationActions.resetNotificationSystemDetailState());
  }, [dispatch]);
  return {
    ...notificationState,
    updateFilters,
    fetchNotificationsSystemList,
    fetchNotificationsSystemDetail,
    resetNotificationSystemDetailState,
  };
};

export default useNotifications;
