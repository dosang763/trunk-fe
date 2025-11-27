import { Currency } from "@/constants/enum";
import dayjs from "dayjs";

export function sortedImageUrl(list: string[]) {
  return [...list].sort((a, b) => {
    const getLeadingNumber = (url: string) =>
      parseInt(url.split("/").pop()?.split("_")[0] ?? "0", 10);

    return getLeadingNumber(a) - getLeadingNumber(b);
  });
}
export const getTimeAgo1 = (date: string) => {
  const now = dayjs();
  const formattedDate = dayjs(date);
  const dateDifference = now.diff(formattedDate);
  const seconds = Math.floor(dateDifference / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) {
    return Math.floor(interval) + " years ago";
  }
  interval = seconds / 2592000;
  if (interval > 1) {
    return Math.floor(interval) + " months ago";
  }
  interval = seconds / 86400;
  if (interval > 1) {
    return Math.floor(interval) + " d";
  }
  interval = seconds / 3600;
  if (interval > 1) {
    return Math.floor(interval) + " h";
  }
  interval = seconds / 60;
  if (interval > 1) {
    return Math.floor(interval) + " m";
  }
  return "Just now";
};

export const getCurrencySymbol = (currency: Currency = Currency.EN): string => {
  switch (currency) {
    case Currency.EN: // USD
      return "$";
    case Currency.ZH_CN: // CNY
      return "¥";
    case Currency.ZH_TW: // TWD
      return "NT$";
    case Currency.ES_LA: // MXN
      return "Mex$";
    case Currency.ES_ES: // EUR
    case Currency.IT: // EUR
    case Currency.DE: // EUR
    case Currency.FR: // EUR
      return "€";
    case Currency.PT: // BRL
      return "R$";
    case Currency.JA: // JPY
      return "¥";
    case Currency.TH: // THB
      return "฿";
    case Currency.KO: // KRW
      return "₩";
    default:
      return "$"; // fallback: return currency symbol if no mapping exists
  }
};

export function getTimeAgo(dateString: string): string {
  const now = dayjs();
  const input = dayjs(dateString);

  const diffInMinutes = now.diff(input, "minute");
  const diffInHours = now.diff(input, "hour");
  const diffInDays = now.diff(input, "day");
  const diffInMonths = now.diff(input, "month");
  const diffInYears = now.diff(input, "year");

  if (diffInMinutes < 1) {
    return "just now";
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""}`;
  } else if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""}`;
  } else if (diffInDays < 30) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""}`;
  } else if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""}`;
  } else {
    return `${diffInYears} year${diffInYears > 1 ? "s" : ""}`;
  }
}

export function getLocaleFromUrl(
  pathname: string,
  locales: string[],
  defaultLocale: string = "en"
) {
  if (!pathname || pathname === "/") return defaultLocale;

  const segments = pathname.split("/").filter(Boolean);
  // example: "/en/new" => ["en", "new"]

  if (segments.length > 0 && locales.includes(segments[0])) {
    return segments[0]; // if locale is at the start of the URL
  }

  return defaultLocale; // fallback when no locale is found
}
