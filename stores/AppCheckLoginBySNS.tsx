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
import { authActions } from "@/stores/auth/authSlice";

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
      accessTokenStorage.set(token);
      setToken(token);
      await setCookieToServer(KEY_STORAGE.SESSION, token);

      // Save ref to localStorage if exists in URL
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl) {
        await setCookieToServer(KEY_STORAGE.REF, refFromUrl);
      }

      // Small delay to ensure token is set in state
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Set loginInfo first with social method from URL
      const socialMethod = searchParams.get("social") || "other";
      dispatch(
        authActions.setLoginInfo({
          method: socialMethod as "email" | "google" | "other",
          email: "", // Will be updated by getProfile
          showSignBackInModal: false,
        })
      );

      // Get user profile to save email for welcome back modal
      try {
        const profileRes = await dispatch(
          authAsyncActions.getProfile()
        ).unwrap();
        console.log("profileRes", profileRes);

        // Small delay to ensure profile is set in state
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (profileRes?.email) {
          console.log(
            "Setting loginInfo with method:",
            socialMethod,
            "email:",
            profileRes.email
          );

          dispatch(
            authActions.setLoginInfo({
              method: socialMethod as "email" | "google" | "other",
              email: profileRes.email,
              showSignBackInModal: false,
            })
          );

          console.log("loginInfo set successfully");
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
      if (refFromUrl) {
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
