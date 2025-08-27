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

      // Save ref to localStorage if exists in URL
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl && refFromUrl !== "default_ref") {
        await setCookieToServer(KEY_STORAGE.REF, refFromUrl);
      }

      shift();
    }
  });

  const handleSetAuth = useCallback(
    async (access_token: string) => {
      // Save ref to localStorage if exists in URL
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl && refFromUrl !== "default_ref") {
        localStorage.setItem(KEY_STORAGE.REF, refFromUrl);
      }

      setTimeout(() => {
        postMessage({
          message: "Login success!",
          token: access_token,
        });
        window.close();
      });
    },
    [postMessage, searchParams]
  );

  useEffect(() => {
    const access_token = searchParams.get("token");
    const social = searchParams.get("social");
    if (!access_token || !social) return;

    handleSetAuth(access_token);
  }, [handleSetAuth, searchParams]);
  return <></>;
};

export default AppCheckLoginBySNS;
