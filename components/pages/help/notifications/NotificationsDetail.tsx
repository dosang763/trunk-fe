"use client";

import { INotificationSystem } from "@/stores/notifications/NotificationsService.type";
import useNotifications from "@/stores/notifications/useNotifications";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";

const NotificationsDetail = ({ info }: { info: INotificationSystem }) => {
  const { resetNotificationSystemDetailState } = useNotifications();
  useEffect(() => {
    return () => {
      resetNotificationSystemDetailState();
    };
  }, [resetNotificationSystemDetailState]);
  return (
    <div className="rounded-lg border border-secondary/18 dark:border-secondary/18">
      <div className="px-5 md:px-10 pt-5 md:pt-10 pb-5">
        <p className="font-bold text-primary2 dark:text-primary2 text-[18px] md:text-[24px] leading-[24px] md:leading-[28px]">
          {info.title}
        </p>
        <div className="text-tiny leading-[130%] text-secondary/60 font-medium mt-2.5 dark:text-secondary/60">
          {getTimeAgo(info.updatedAt)}, Updated
        </div>
      </div>
      <div className="bg-tertiary/8 px-5 md:px-10 pt-5 md:pt-10 pb-[40px] md:pb-[60px]">
        <span
          className="font-medium text-base text-primary2 -tracking-wider whitespace-pre-line dark:text-primary2"
          dangerouslySetInnerHTML={{ __html: info.content }}
        ></span>
      </div>
    </div>
  );
};

export default NotificationsDetail;
