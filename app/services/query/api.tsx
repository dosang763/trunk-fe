import { LOCAL_STORAGE_KEYS } from "@/app/classes/Storage";
import { accessibilityActions } from "@/app/features/accessibility/accessibilitySlice";
import { TRootState } from "@/app/store";
import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const ref = new URL(document.location as any).searchParams.get("ref");
    const state = getState() as TRootState;
    console.log("state-", state);
    const userActive = localStorage.getItem("userActive");
    const refStorage = localStorage.getItem("ref");
    const key = userActive
      ? userActive
      : `${new Date().valueOf()}${(Math.random() * 50000).toFixed(0)}`;
    if (!userActive) {
      localStorage.setItem("userActive", key);
    }
    headers.append("userActiveKey", key);
    headers.append("ref", refStorage ? refStorage : ref ? ref : "");
    headers.set("User-Agent", navigator.userAgent);
    headers.append("Max-Touch-Points", String(navigator.maxTouchPoints));
    headers.append("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    return headers;
  },
  credentials: "include",
});

const baseQueryWithCheckBan: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  const result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 403) {
    const data: any = result.error.data;
    window.localStorage.setItem(LOCAL_STORAGE_KEYS.message, data.message[0]);
    window.localStorage.removeItem(LOCAL_STORAGE_KEYS.isAuth);
    api.dispatch(accessibilityActions.toggleSanction(true));
  }
  return result;
};

const api = createApi({
  baseQuery: baseQueryWithCheckBan,
  endpoints: () => ({}),
  keepUnusedDataFor: 0,
});

export default api;
