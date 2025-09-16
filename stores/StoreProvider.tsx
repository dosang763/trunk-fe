"use client";
import { Provider } from "react-redux";
import { store, persistor } from "./store";
import { PersistGate } from "redux-persist/integration/react";
import React from "react";
import { SocketProvider } from "@/services/socket/SocketProvider";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <SocketProvider>
        <PersistGate
          loading={null}
          persistor={persistor}
          // onBeforeLift={onBeforeLift}
        >
          {children}
        </PersistGate>
      </SocketProvider>
    </Provider>
  );
}
