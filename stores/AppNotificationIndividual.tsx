"use client";
import { useEffect } from "react";
import useNotifications from "./notifications/useNotifications";
import useModal from "@/hooks/useModal";

const AppNotificationIndividual = () => {
  const { openModal } = useModal();
  const { individualOneByUser } = useNotifications();

  useEffect(() => {
    if (individualOneByUser) {
      openModal({
        type: "popup/notification-individual",
        propsState: {
          title: individualOneByUser.title,
          description: individualOneByUser.content,
          createdAt: individualOneByUser.createdAt,
          publishDate: individualOneByUser.updatedAt,
        },
      });
    }
  }, [individualOneByUser, openModal]);

  return <></>;
};

export default AppNotificationIndividual;
