"use client";
import { useCallback, useEffect } from "react";
import { accessTokenStorage, refreshTokenStorage } from "./storageManager";
import { useSearchParams } from "next/navigation";
import useModal from "@/hooks/useModal";
import useAuth from "@/hooks/useAuth";
import { setCookieToClient } from "@/stores/actions";
import { KEY_STORAGE } from "@/constants/const";
import { useBroadcastChannel } from "@/hooks/useBroadcastChannel";
import { useAppDispatch } from "@/stores/hook";
import {
  authActions,
  authAsyncActions,
  EUserLoginMethod,
} from "@/stores/auth/authSlice";

const AppCheckLoginBySNS = () => {
  const { shift } = useModal();
  const { setToken, setLoginInfo } = useAuth();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { postMessage } = useBroadcastChannel("login", async (message) => {
    const { token, refresh_token } = (message || {}) as {
      message: string;
      token: string;
      refresh_token?: string;
    };
    if (token) {
      accessTokenStorage.set(token);
      if (refresh_token) {
        refreshTokenStorage.set(refresh_token);
        dispatch(authActions.setRefreshToken(refresh_token));
      }
      setToken(token);
      setCookieToClient(KEY_STORAGE.SESSION, token);

      // Save ref to localStorage if exists in URL
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl) {
        setCookieToClient(KEY_STORAGE.REF, refFromUrl);
      }
      const social = localStorage.getItem(KEY_STORAGE.SOCIAL);

      // Get user profile to save email for welcome back modal
      try {
        const profileRes = await dispatch(
          authAsyncActions.getProfile()
        ).unwrap();
        if (profileRes?.email) {
          setLoginInfo({
            method: social as EUserLoginMethod,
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

  // Listen for messages from popup windows
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      console.log("AppCheckLoginBySNS - Received message:", event.data);
      // Verify origin for security
      if (event.origin !== window.location.origin) return;

      if (event.data?.type === "SOCIAL_LOGIN_ERROR") {
        const { message } = event.data.data;
        console.log("AppCheckLoginBySNS - Setting socialLoginError:", message);
        dispatch(authActions.setSocialLoginError(message));
      } else if (event.data?.type === "FACEBOOK_LOGIN_CANCELLED") {
        // Handle Facebook login cancellation - could show a different message
        const { message } = event.data.data;
        console.log(
          "AppCheckLoginBySNS - Setting socialLoginError (cancelled):",
          message
        );
        dispatch(authActions.setSocialLoginError(message));
      } else if (event.data?.type === "FACEBOOK_LOGIN_FAILED") {
        // Handle Facebook login failure
        const { message } = event.data.data;
        console.log(
          "AppCheckLoginBySNS - Setting socialLoginError (failed):",
          message
        );
        dispatch(authActions.setSocialLoginError(message));
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [dispatch]);

  const handleSetAuth = useCallback(
    async (access_token: string, social: string, refresh_token?: string) => {
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl) {
        localStorage.setItem(KEY_STORAGE.REF, refFromUrl);
      }

      if (social) {
        localStorage.setItem(KEY_STORAGE.SOCIAL, social);
      }

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      // on mobile
      if (isMobile) {
        accessTokenStorage.set(access_token);
        if (refresh_token) {
          refreshTokenStorage.set(refresh_token);
          dispatch(authActions.setRefreshToken(refresh_token));
        }
        setToken(access_token);
        await setCookieToClient(KEY_STORAGE.SESSION, access_token);

        if (refFromUrl) {
          await setCookieToClient(KEY_STORAGE.REF, refFromUrl);
        }

        try {
          const profileRes = await dispatch(
            authAsyncActions.getProfile()
          ).unwrap();
          if (profileRes?.email) {
            const socialMethod = profileRes.loginWithSocial || "other";

            setLoginInfo({
              method: socialMethod as EUserLoginMethod,
              email: profileRes.email,
              showSignBackInModal: false,
            });
          }
        } catch (error) {
          console.error("Failed to get profile after social login:", error);
        }

        const locale = window.location.pathname.split("/")[1] || "en";
        window.location.href = `/${locale}`;
      } else {
        // on desktop
        setTimeout(() => {
          postMessage({
            message: "Login success!",
            token: access_token,
            refresh_token,
          });
          window.close();
        });
      }
    },
    [postMessage, searchParams, dispatch, setToken, setLoginInfo]
  );

  useEffect(() => {
    const access_token = searchParams.get("token");
    const refresh_token =
      searchParams.get("refresh_token") || searchParams.get("refreshToken");
    const social = searchParams.get("social");
    const error = searchParams.get("error");
    const errorCode = searchParams.get("error_code");
    const errorDescription = searchParams.get("error_description");
    const errorReason = searchParams.get("error_reason");

    // Handle Facebook login error (user cancelled or denied permissions)
    if (
      error === "access_denied" &&
      errorCode === "200" &&
      errorReason === "user_denied"
    ) {
      // Send message to parent window to close popup
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "FACEBOOK_LOGIN_CANCELLED",
            data: {
              message: "Facebook login was cancelled by user",
              error: error,
              errorCode: errorCode,
              errorDescription: errorDescription,
              errorReason: errorReason,
            },
          },
          window.location.origin
        );
      }
      // Close the popup
      setTimeout(() => {
        window.close();
      }, 100);
      return;
    }

    // Handle case where Facebook login returns no token
    if (!access_token && social === "facebook") {
      // Send message to parent window to close popup
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "FACEBOOK_LOGIN_FAILED",
            data: { message: "No token returned from Facebook login" },
          },
          window.location.origin
        );
      }
      // Close the popup
      setTimeout(() => {
        window.close();
      }, 100);
      return;
    }

    if (error === "server_error") {
      dispatch(
        authActions.setSocialLoginError(
          "This Social Account is a deleted account so it can't be used. Please use a different Social Account"
        )
      );

      // Send error message to parent window
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "SOCIAL_LOGIN_ERROR",
            data: {
              message:
                "This Social Account is a deleted account so it can't be used. Please use a different Social Account",
              error: error,
            },
          },
          window.location.origin
        );
      }

      // Close the popup after sending message
      setTimeout(() => {
        window.close();
      }, 100);
      return;
    }

    if (!access_token || !social) return;

    handleSetAuth(access_token, social, refresh_token || undefined);
  }, [handleSetAuth, searchParams]);
  return <></>;
};

export default AppCheckLoginBySNS;
