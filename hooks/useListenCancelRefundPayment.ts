import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";
import { IResponsePayment } from "./useListenPaymentCompleted";

export const useListenCancelRefundPayment = (
  onMergedReceived: (data: IResponsePayment) => void
) => {
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket) return;

    const handler = (data: any) => {
      if (data) {
        onMergedReceived(data);
      }
    };

    // Listen to both events
    socket.on("paymentCancelled", handler);
    socket.on("paymentRefunded", handler);

    // Cleanup when the component unmounts
    return () => {
      socket.off("paymentCancelled", handler);
      socket.off("paymentRefunded", handler);
    };
  }, [socket]);
};
