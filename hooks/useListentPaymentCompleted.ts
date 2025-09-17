import { SocketContext } from "@/services/socket/SocketContext";
import { useContext, useEffect } from "react";
import useAuth from "./useAuth";
export interface IResponsePayment {
  userId: number;
}

export const useListentPaymentCompleted = (
  onMergedReceived: (data: IResponsePayment) => void
) => {
  const socket = useContext(SocketContext);
  const { loginInfo } = useAuth();

  useEffect(() => {
    if (!socket) return;

    const handler = (data: any) => {
      if (data.chapterId === loginInfo.id) {
        onMergedReceived(data);
      }
    };

    socket.on("paymentCompleted", handler);

    return () => {
      socket.off("paymentCompleted", handler);
    };
  }, [socket]);
};
