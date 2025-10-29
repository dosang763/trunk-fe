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
import { useTranslations } from "next-intl";

const AppCheckLoginBySNS = () => {
  const { shift } = useModal();
  const { setToken, setLoginInfo } = useAuth();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const t = useTranslations();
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

      // Set isAuth to true immediately after setting token for social login
      dispatch(authActions.setToken(token));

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
        // Even if getProfile fails, user is still authenticated with valid token
        // Set basic login info with social method
        setLoginInfo({
          method: social as EUserLoginMethod,
          email: "", // Will be empty until getProfile succeeds
          showSignBackInModal: false,
        });
      }

      shift();
    }
  });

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

        // Set isAuth to true immediately after setting token for social login
        dispatch(authActions.setToken(access_token));

        if (refFromUrl) {
          await setCookieToClient(KEY_STORAGE.REF, refFromUrl);
        }

        try {
          const profileRes = await dispatch(
            authAsyncActions.getProfile()
          ).unwrap();
          if (profileRes?.email) {
            const socialMethod = social;

            setLoginInfo({
              method: socialMethod as EUserLoginMethod,
              email: profileRes.email,
              showSignBackInModal: false,
            });
          }
        } catch (error) {
          console.error("Failed to get profile after social login:", error);
          // Even if getProfile fails, user is still authenticated with valid token
          // Set basic login info with social method
          const social = localStorage.getItem(KEY_STORAGE.SOCIAL);
          setLoginInfo({
            method: social as EUserLoginMethod,
            email: "", // Will be empty until getProfile succeeds
            showSignBackInModal: false,
          });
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

    // Handle deleted account error - store error and close popup
    if (error === "this_account_has_been_deleted") {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        // On mobile, store error in localStorage and let the form handle it
        localStorage.setItem(
          "social_login_error",
          "this_account_has_been_deleted"
        );
        // Don't redirect, just let the current page handle the error
        return;
      } else {
        // On desktop, send error message to parent window via BroadcastChannel
        const channel = new BroadcastChannel("login_deleted_account_error");
        channel.postMessage({
          type: "SOCIAL_LOGIN_DELETED_ACCOUNT_ERROR",
        });
        channel.close();

        // Close the popup after a short delay to allow message to be sent
        setTimeout(() => {
          window.close();
        }, 100);
      }
      return;
    }

    // Handle sanction not expired error - inform parent window and close popup
    if (error === "user_sanction_not_expired") {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        // On mobile, store error in localStorage and let the form handle it
        localStorage.setItem("social_login_error", "user_sanction_not_expired");
        // Don't redirect, just let the current page handle the error
        return;
      } else {
        // On desktop, send error message to parent window via BroadcastChannel
        const channel = new BroadcastChannel("login_sanction_error");
        channel.postMessage({
          type: "SOCIAL_LOGIN_SANCTION_NOT_EXPIRED",
        });
        channel.close();

        setTimeout(() => {
          window.close();
        }, 100);
      }
      return;
    }

    // Handle Facebook login error (user cancelled or denied permissions)
    if (
      error === "access_denied" &&
      errorCode === "200" &&
      errorReason === "user_denied"
    ) {
      // Set error message in store

      // Send message to parent window to close popup
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "SOCIAL_LOGIN_ERROR",
            data: {
              message: "Facebook login was cancelled. Please try again.",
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
      window.close();
      return;
    }

    // Handle case where Facebook login returns no token
    if (!access_token && social === "facebook") {
      // Set error message in store

      // Send message to parent window to close popup
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "SOCIAL_LOGIN_ERROR",
            data: { message: "Facebook login failed. Please try again." },
          },
          window.location.origin
        );
      }
      // Close the popup
      window.close();
      return;
    }

    // Handle any other error cases
    if (error && !access_token) {
      // Send error message to parent window
      if (window.opener) {
        window.opener.postMessage(
          {
            type: "SOCIAL_LOGIN_ERROR",
            data: {
              message: `Social login failed: ${
                errorDescription || error
              }. Please try again.`,
              error: error,
              errorDescription: errorDescription,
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
