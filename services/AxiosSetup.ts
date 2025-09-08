import axios, { AxiosError } from "axios";
import { baseURL } from "@/constants/env";
import {
  accessTokenStorage,
  refreshTokenStorage,
} from "@/stores/storageManager";
import refreshToken from "./refreshToken";
import _ from "lodash";
import { store } from "@/stores/store";
import { authActions } from "@/stores/auth/authSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { setCookieToServer } from "@/stores/actions";
import { KEY_STORAGE } from "@/constants/const";

let storeInstance: typeof store;

export const injectStore = (_store: typeof store) => {
  storeInstance = _store;
};

let refreshingFn: ReturnType<typeof refreshToken> | undefined = undefined;

// Function to generate or get window ID
const getWindowId = (): string => {
  if (typeof window === "undefined") {
    return "server-side";
  }

  let windowId = localStorage.getItem("window-id");
  if (!windowId) {
    // Generate a unique window ID using timestamp and random string
    windowId = `win_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem("window-id", windowId);
  }
  return windowId;
};

function isUnauthorizedError(error: AxiosError<unknown>) {
  return (
    error.response?.status === 401 &&
    !error.response.config.url?.includes("refresh-token")
  );
}

const axiosInstance = axios.create({
  baseURL,
  withCredentials: false, // chỉ set khi sử dụng cookie là nơi lưu trữ thông tin.
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = accessTokenStorage.get();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    // Add referral code to header if exists
    // Priority: localStorage (newest) > URL params > cookies
    let refValue = null;

    // Check localStorage first (most up-to-date)
    if (typeof window !== "undefined") {
      const localRef = localStorage.getItem("ref");
      if (localRef) {
        refValue = localRef;
      }
    }

    // Fallback to cookies if localStorage doesn't have valid ref
    if (!refValue) {
      if (typeof document !== "undefined") {
        const cookies = document.cookie;
        const refCookieMatch = cookies.match(/(?:^|;)\s*ref=([^;]*)/);
        refValue = refCookieMatch ? refCookieMatch[1] : null;
      }
    }

    if (refValue) {
      config.headers["x-referral-code"] = refValue;
    }

    // Add timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    config.headers["Timezone"] = timezone;

    // Add window ID to header
    const windowId = getWindowId();
    config.headers["x-window-id"] = windowId;

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  async (res) => res,
  async (error: AxiosError<unknown>) => {
    const originalConfig = _.clone(error?.config);
    if (!originalConfig) return Promise.reject(error);

    if (isUnauthorizedError(error)) {
      try {
        if (!refreshingFn) {
          refreshingFn = refreshToken();
        }

        const [newAccessToken, newRefreshToken] = await refreshingFn;
        accessTokenStorage.set(newAccessToken);
        refreshTokenStorage.set(newRefreshToken);
        setCookieToServer(KEY_STORAGE.SESSION, newAccessToken);

        if (newAccessToken) {
          originalConfig.headers.set(
            "Authorization",
            `Bearer ${newAccessToken}`
          );

          return await axiosInstance(originalConfig);
        }
      } catch (refreshError) {
        console.log("error refresh", refreshError);
        logout();
        return Promise.reject(refreshError);
      } finally {
        console.log("reset");
        refreshingFn = undefined;
      }

      // Nếu refresh thất bại
      accessTokenStorage.delete();
      refreshTokenStorage.delete();
      logout();
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

const logout = () => {
  storeInstance.dispatch(
    authActions.logout({
      showSignBackInModal: true,
    })
  );
  storeInstance.dispatch(contentWatchedActions.resetContentWatched());
  // window.location.href = "/";
};

export default axiosInstance;
