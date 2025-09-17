import { LOCAL_STORAGE_KEY } from "@/constants/enum";
import useAuth from "@/hooks/useAuth";
import { PropsWithChildren, useEffect, useRef, useState } from "react";
import { Socket } from "socket.io-client";
import socketInit from "./socket";
import { SocketContext } from "./SocketContext";

export const SocketProvider = ({ children }: PropsWithChildren) => {
  const socketRef = useRef<Socket | null>(null);
  const { isAuth } = useAuth();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Delay to ensure localStorage is available (e.g. during SSR hydration)
    const initSocket = () => {
      const token = localStorage.getItem(LOCAL_STORAGE_KEY.TOKEN);
      if (!token || socketRef.current || !isAuth) return;

      const socketInstance = socketInit(token);
      console.log(socketInstance);
      if (socketInstance) {
        socketRef.current = socketInstance;
        setReady(true);
      }
    };

    // Optional: Wrap in requestAnimationFrame to ensure browser is ready
    requestAnimationFrame(initSocket);

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [isAuth]);

  return (
    <SocketContext.Provider value={socketRef.current || undefined}>
      {children}
    </SocketContext.Provider>
  );
};
