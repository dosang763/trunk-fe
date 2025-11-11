import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";

export interface IQaReplyEvent {
  userId: number;
  ticketId: number;
  responseId: number;
}

// Listen for QA reply events targeted to a specific user
// Caller should verify userId matches current profile and refresh QA state
export const useListenQaReplyUser = (
  onEvent: (data: IQaReplyEvent) => void
) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    const handler = (data: IQaReplyEvent) => {
      if (data) {
        onEvent(data);
      }
    };

    socket.on("qaReplyUser", handler);

    return () => {
      socket.off("qaReplyUser", handler);
    };
  }, [socket, onEvent]);
};