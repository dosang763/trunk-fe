import { KEY_STORAGE } from "@/constants/const";
import { baseURL } from "@/constants/env";
import { setCookieToServer } from "@/stores/actions";
import { authActions, LoginInfo } from "@/stores/auth/authSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import {
  accessTokenStorage,
  refreshTokenStorage,
} from "@/stores/storageManager";
import { store } from "@/stores/store";
import axios, { AxiosError } from "axios";
import _ from "lodash";
import refreshToken from "./refreshToken";

let storeInstance: typeof store;

export function getLocaleClient() {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|; )NEXT_LOCALE=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : "en";
}

export const injectStore = (_store: typeof store) => {
  storeInstance = _store;
};

let refreshingFn: ReturnType<typeof refreshToken> | undefined = undefined;

// Function to generate or get window ID
const getWindowId = (): string => {
  if (typeof window === "undefined") return "server-side";
  if (!window.name) {
    window.name = `win_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
  }
  return window.name;
};

function isUnauthorizedError(error: AxiosError<unknown>) {
  return (
    error.response?.status === 401 &&
    !error.response.config.url?.includes("refresh-token")
  );
}

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = accessTokenStorage.get();
    config.headers["x-client-lang"] = getLocaleClient();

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

    // Add safe mode header
    if (typeof window !== "undefined") {
      const safeMode = localStorage.getItem("x-safe-mode");

      const validSafeMode = safeMode === "inactive" ? "inactive" : "active";
      config.headers["x-safe-mode"] = validSafeMode;
    }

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
            "authorization",
            `Bearer ${newAccessToken}`
          );
          // retry original request
          try {
            return await axios.request(originalConfig);
          } catch (innerError) {
            logout();
            console.log("error inner", innerError);
            if (isUnauthorizedError(innerError as AxiosError<unknown>)) {
              throw innerError;
            }
            //  else {
            //   handleError(error);
            // }
          }
        }
      } catch (error) {
        console.log("error refesh", error);
        logout();
        // redirect to /login and clear token
      } finally {
        console.log("reset");
        refreshingFn = undefined;
      }
      accessTokenStorage.delete();
      refreshTokenStorage.delete();
      logout();
    }

    return Promise.reject(error);
  }
);

const logout = (loginInfo?: Partial<LoginInfo>) => {
  storeInstance.dispatch(
    authActions.logout({
      showSignBackInModal: loginInfo?.showSignBackInModal,
    })
  );
  storeInstance.dispatch(contentWatchedActions.resetContentWatched());
  // window.location.href = "/";
};

export default axiosInstance;
