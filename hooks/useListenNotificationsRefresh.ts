import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";

// Listen for global notifications refresh without payload
// When triggered, caller should refetch new-flag or set badge
export const useListenNotificationsRefresh = (
  onEvent: () => void
) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    const handler = () => {
      onEvent();
    };

    socket.on("notificationsRefresh", handler);

    return () => {
      socket.off("notificationsRefresh", handler);
    };
  }, [socket, onEvent]);
};