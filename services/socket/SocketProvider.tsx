import { LOCAL_STORAGE_KEY } from "@/constants/enum";
import { useAppSelector } from "@/stores/hook";
import { PropsWithChildren, useEffect, useRef } from "react";
import { Socket } from "socket.io-client";
import socketInit from "./socket";
import { SocketContext } from "./SocketContext";

export const SocketProvider = ({ children }: PropsWithChildren) => {
  const socketRef = useRef<Socket | null>(null);
  const { isAuth, profile } = useAppSelector((state) => state.auth);
  const uuid = profile?.currentSession?.uuid;

  useEffect(() => {
    // Delay to ensure localStorage is available (e.g. during SSR hydration)
    const initSocket = () => {
      const token = localStorage.getItem(LOCAL_STORAGE_KEY.TOKEN);
      if (!token || socketRef.current || !isAuth || !uuid) return;

      const socketInstance = socketInit(token, uuid);
      if (socketInstance) {
        socketRef.current = socketInstance;
      }
    };

    // Optional: Wrap in requestAnimationFrame to ensure browser is ready
    requestAnimationFrame(initSocket);

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [isAuth, uuid]);

  return (
    <SocketContext.Provider value={socketRef.current || undefined}>
      {children}
    </SocketContext.Provider>
  );
};
