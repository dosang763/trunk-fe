"use client";

import { useEffect, useState } from "react";
import AppButton from "@/components/base/AppButton";
import useNotifications from "@/stores/notifications/useNotifications";
import NotificationsTable from "./NotificationsTable";
import NotificationsDetail from "./NotificationsDetail";
import Loading from "@/components/common/Loading";
import { useTranslations } from "next-intl";
import useAuth from "@/hooks/useAuth";

const Notifications = () => {
  const t = useTranslations("common");
  const {
    notificationSystemDetail,
    fetchNotificationsSystemList,
    fetchNotificationsSystemDetail,
    clearNotificationsNewFlag,
  } = useNotifications();
  const [isViewDetail, setIsViewDetail] = useState<number | undefined>(
    undefined
  );

  useEffect(() => {
    // Clear new notifications badge when entering Notifications screen
    clearNotificationsNewFlag();
    fetchNotificationsSystemList();
  }, [fetchNotificationsSystemList, clearNotificationsNewFlag]);

  useEffect(() => {
    if (isViewDetail) {
      fetchNotificationsSystemDetail({ id: isViewDetail });
    }
  }, [fetchNotificationsSystemDetail, isViewDetail]);

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[0px] mt-[20px] sm:mt-[30px] flex flex-col gap-[20px] sm:gap-[30px] min-h-[50vh] bg-white dark:bg-white">
      <h1 className="font-extrabold text-[20px] sm:text-[28px] text-primary2 dark:text-primary2">
        {t("notifications.title")}
      </h1>
      {!isViewDetail && (
        <NotificationsTable setIsViewDetail={setIsViewDetail} />
      )}
      {!!isViewDetail && !!notificationSystemDetail ? (
        <>
          <NotificationsDetail info={notificationSystemDetail} />
          <AppButton
            className="w-[85px]! ml-auto text-[16px]"
            size="s"
            color="tertiary"
            variant="outlinedNotifications"
            onClick={() => setIsViewDetail(undefined)}
          >
            {t("notifications.list")}
          </AppButton>
        </>
      ) : (
        !!isViewDetail && <Loading className="mt-[50vh]"></Loading>
      )}
    </div>
  );
};

export default Notifications;
