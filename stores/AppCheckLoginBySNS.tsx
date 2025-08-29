"use client";
import { useCallback, useEffect } from "react";
import { accessTokenStorage } from "./storageManager";
import { useSearchParams } from "next/navigation";
import useModal from "@/hooks/useModal";
import useAuth from "@/hooks/useAuth";
import { setCookieToServer } from "./actions";
import { KEY_STORAGE } from "@/constants/const";
import { useBroadcastChannel } from "@/hooks/useBroadcastChannel";
import { useAppDispatch } from "@/stores/hook";
import { authAsyncActions } from "@/stores/auth/authSlice";

const AppCheckLoginBySNS = () => {
  const { shift } = useModal();
  const { setToken, setLoginInfo } = useAuth();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { postMessage } = useBroadcastChannel("login", async (message) => {
    const { token } = (message || {}) as {
      message: string;
      token: string;
    };
    if (token) {
      // Get social method from URL params
      const socialMethod = searchParams.get("social");

      // Use loginWithGoogle action instead of just setToken
      if (socialMethod === "google") {
        console.log("loginWithGoogle", token);
        await dispatch(authAsyncActions.loginWithGoogle({ token }));
      } else {
        // Fallback to regular setToken for other social methods
        accessTokenStorage.set(token);
        setToken(token);
        await setCookieToServer(KEY_STORAGE.SESSION, token);
      }

      // Save ref to localStorage if exists in URL
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl && refFromUrl !== "default_ref") {
        await setCookieToServer(KEY_STORAGE.REF, refFromUrl);
      }

      // Get user profile to save email for welcome back modal
      try {
        const profileRes = await dispatch(
          authAsyncActions.getProfile()
        ).unwrap();
        console.log("profileRes", profileRes);
        if (profileRes?.email) {
          setLoginInfo({
            method: socialMethod === "google" ? "google" : "email", // Use the actual social login method from URL
            email: profileRes.email,
            showSignBackInModal: false,
          });
        }
      } catch (error) {
        console.error("Failed to get profile after social login:", error);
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
