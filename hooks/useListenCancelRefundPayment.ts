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

    // Lắng nghe cả 2 sự kiện
    socket.on("paymentCancelled", handler);
    socket.on("paymentRefunded", handler);

    // Cleanup khi component unmount
    return () => {
      socket.off("paymentCancelled", handler);
      socket.off("paymentRefunded", handler);
    };
  }, [socket]);
};
