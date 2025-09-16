import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";

export const useListentPaymentCompleted = () => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    const handler = (data: any) => {
      if (data) {
        console.log("paymentCompleted-----", data);
      }
    };

    socket.on("paymentCompleted", handler);

    return () => {
      socket.off("paymentCompleted", handler);
    };
  }, [socket]);
};
