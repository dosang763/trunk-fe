import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";
export interface IResponsePayment {
  userId: number;
}

export const useListentPaymentCompleted = (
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

    socket.on("paymentCompleted", handler);

    return () => {
      socket.off("paymentCompleted", handler);
    };
  }, [socket]);
};
