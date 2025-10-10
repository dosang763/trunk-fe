"use client";
import { useCallback, useEffect } from "react";
import { accessTokenStorage, refreshTokenStorage } from "./storageManager";
import { useSearchParams } from "next/navigation";
import useModal from "@/hooks/useModal";
import useAuth from "@/hooks/useAuth";
import { setCookieToServer } from "./actions";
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
      await setCookieToServer(KEY_STORAGE.SESSION, token);

      // Save ref to localStorage if exists in URL
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl) {
        await setCookieToServer(KEY_STORAGE.REF, refFromUrl);
      }

      // Get user profile to save email for welcome back modal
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

      shift();
    }
  });

  const handleSetAuth = useCallback(
    async (access_token: string, social: string, refresh_token?: string) => {
      const refFromUrl = searchParams.get("ref");
      if (refFromUrl) {
        localStorage.setItem(KEY_STORAGE.REF, refFromUrl);
      }

      // Lưu thông tin social vào localStorage
      if (social) {
        localStorage.setItem(KEY_STORAGE.SOCIAL, social);
      }

      // Kiểm tra xem có phải là mobile không
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        // Trên mobile: Lưu token trực tiếp và redirect về trang chủ
        accessTokenStorage.set(access_token);
        if (refresh_token) {
          refreshTokenStorage.set(refresh_token);
          dispatch(authActions.setRefreshToken(refresh_token));
        }
        setToken(access_token);
        await setCookieToServer(KEY_STORAGE.SESSION, access_token);

        // Save ref to localStorage if exists in URL
        if (refFromUrl) {
          await setCookieToServer(KEY_STORAGE.REF, refFromUrl);
        }

        // Get user profile to save email for welcome back modal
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

        // Redirect về trang chủ với locale
        const locale = window.location.pathname.split("/")[1] || "en";
        window.location.href = `/${locale}`;
      } else {
        // Trên desktop (popup): Sử dụng BroadcastChannel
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
    if (!access_token || !social) return;

    handleSetAuth(access_token, social, refresh_token || undefined);
  }, [handleSetAuth, searchParams]);
  return <></>;
};

export default AppCheckLoginBySNS;
