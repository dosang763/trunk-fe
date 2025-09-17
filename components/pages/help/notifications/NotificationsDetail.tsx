"use client";

import { INotificationSystem } from "@/stores/notifications/NotificationsService.type";
import useNotifications from "@/stores/notifications/useNotifications";
import { getTimeAgo } from "@/utils/utils";
import { useEffect } from "react";

const NotificationsDetail = ({ info }: { info: INotificationSystem }) => {
  console.log(info);

  const { resetNotificationSystemDetailState } = useNotifications();
  useEffect(() => {
    return () => {
      resetNotificationSystemDetailState();
    };
  }, [resetNotificationSystemDetailState]);
  return (
    <div className="rounded-lg border border-secondary/18 dark:border-neutral-gray8/16">
      <div className="px-10 pt-10 pb-5">
        <h2 className="font-bold text-primary2 dark:text-white">
          {info.title}
        </h2>
        <div className="text-tiny leading-[130%] text-secondary/60 font-medium mt-2.5 dark:text-neutral-gray8/60">
          {getTimeAgo(info.updatedAt)}, Updated
        </div>
      </div>
      <div className="bg-tertiary/8 px-10 pt-10 pb-[60px]">
        <span
          className="font-medium text-base text-secondary/60 -tracking-wider whitespace-pre-line dark:text-neutral-gray8/60"
          dangerouslySetInnerHTML={{ __html: info.content }}
        ></span>
      </div>
    </div>
  );
};

export default NotificationsDetail;
