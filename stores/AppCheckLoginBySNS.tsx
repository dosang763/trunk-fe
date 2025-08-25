"use client";
import { useCallback, useEffect } from "react";
import { accessTokenStorage } from "./storageManager";
import { useSearchParams } from "next/navigation";
import useModal from "@/hooks/useModal";
import useAuth from "@/hooks/useAuth";
import { setCookieToServer } from "./actions";
import { KEY_STORAGE } from "@/constants/const";
import { useBroadcastChannel } from "@/hooks/useBroadcastChannel";

const AppCheckLoginBySNS = () => {
  const { shift } = useModal();
  const { setToken } = useAuth();
  const searchParams = useSearchParams();
  const { postMessage } = useBroadcastChannel("login", async (message) => {
    const { token } = (message || {}) as {
      message: string;
      token: string;
    };
    if (token) {
      accessTokenStorage.set(token);
      setToken(token);
      await setCookieToServer(KEY_STORAGE.SESSION, token);
      shift();
    }
  });

  const handleSetAuth = useCallback(
    async (access_token: string) => {
      setTimeout(() => {
        postMessage({
          message: "Login success!",
          token: access_token,
        });
        window.close();
      });
    },
    [postMessage]
  );

  useEffect(() => {
    const message = searchParams.get("message");
    const access_token = searchParams.get("token");
    const social = searchParams.get("social");

    if (!social || message) {
      setTimeout(() => {
        window.close();
      });
      return;
    }
    if (!access_token) return;

    handleSetAuth(access_token);
  }, [handleSetAuth, searchParams]);
  return <></>;
};

export default AppCheckLoginBySNS;
