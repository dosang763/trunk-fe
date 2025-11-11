import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hook";
import {
  notificationActions,
  notificationAsyncActions,
} from "./notificationsSlice";
import {
  INotificationUser,
  TNotificationSystemDetailParams,
  TNotificationSystemParams,
} from "./NotificationsService.type";
import { NotificationsService } from "./NotificationsService";

const useNotifications = () => {
  const dispatch = useAppDispatch();
  const notificationState = useAppSelector((state) => state.notification);
  const { notificationSystemFilter } = notificationState;
  const [individualOneByUser, setIndividualOneByUser] =
    useState<INotificationUser | null>(null);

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
  const fetchNotificationsNewFlag = useCallback(() => {
    return dispatch(notificationAsyncActions.getNotificationsNewFlag());
  }, [dispatch]);

  const clearNotificationsNewFlag = useCallback(() => {
    // Set global new-flag to false when user visits Notifications screen
    dispatch(notificationActions.setIsNewNotification(false));
  }, [dispatch]);

  const getIndividualOneByUser = useCallback(async () => {
    try {
      const res = await NotificationsService.getNotificationsUserList({
        page: 1,
        limit: 1,
      });
      if (res.status === 200) {
        setIndividualOneByUser(res.data.data.data[0]);
      }
      setIndividualOneByUser(null);
    } catch (e) {
      console.log(e);
      setIndividualOneByUser(null);
    }
  }, []);
  // const fetchNotificationsUserDetail = useCallback(
  //   (params: TNotificationUserDetailParams) => {
  //     return dispatch(
  //       notificationAsyncActions.getNotificationsUserDetail(params)
  //     );
  //   },
  //   [dispatch]
  // );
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

  useEffect(() => {
    updateFilters({ page: 1 });
  }, []);

  return {
    ...notificationState,
    individualOneByUser,
    updateFilters,
    fetchNotificationsSystemList,
    fetchNotificationsSystemDetail,
    resetNotificationSystemDetailState,
    getIndividualOneByUser,
    fetchNotificationsNewFlag,
    clearNotificationsNewFlag,
  };
};

export default useNotifications;
