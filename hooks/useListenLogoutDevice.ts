import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";

export interface ILogoutEvent {
  uuid: string;
  key: string;
  message: string;
  timestamp: string;
}

export const useListenLogoutDevice = (
  onUserLogout: (data: ILogoutEvent) => void
) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) {
      console.warn("Socket not available for useListenLogoutDevice");
      return;
    }

    const handler = (data: ILogoutEvent) => {
      try {
        onUserLogout(data);
      } catch (error) {
        console.error("Error handling logout event:", error);
      }
    };

    socket.on("userLogout", handler);

    return () => {
      socket.off("userLogout", handler);
    };
  }, [socket, onUserLogout]);
};
