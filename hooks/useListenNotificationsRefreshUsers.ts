import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";

export interface INotificationsRefreshUsersPayload {
  userIds: number[];
}

// Listen for notifications refresh targeted to specific users
// Caller decides whether current user is affected and then updates state
export const useListenNotificationsRefreshUsers = (
  onEvent: (data: INotificationsRefreshUsersPayload) => void
) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    const handler = (data: INotificationsRefreshUsersPayload) => {
      if (data && Array.isArray(data.userIds)) {
        onEvent(data);
      }
    };

    socket.on("notificationsRefreshUsers", handler);

    return () => {
      socket.off("notificationsRefreshUsers", handler);
    };
  }, [socket, onEvent]);
};