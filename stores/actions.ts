"use server";

import { cookies } from "next/headers";

export const setCookieToServer = async (cookieName: string, value: string) => {
  (await cookies()).set(cookieName, value);
};

export const deleteCookieToServer = async (cookieName: string) => {
  (await cookies()).delete(cookieName);
};

export const getCookie = async (cookieName: string) => {
  return (await cookies()).get(cookieName);
};
