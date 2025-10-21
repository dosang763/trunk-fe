"use client";

import Cookies from "js-cookie";

export const setCookieToClient = (
  cookieName: string,
  value: string,
  days = 7
) => {
  Cookies.set(cookieName, value, { expires: days });
};

export const deleteCookieToClient = (cookieName: string) => {
  Cookies.remove(cookieName);
};

export const getCookieFromClient = (cookieName: string) => {
  return Cookies.get(cookieName);
};
