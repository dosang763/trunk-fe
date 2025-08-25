import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import locales from "../locales.json";

export const routing = defineRouting({
  locales: ["EN", ...locales.map((i) => i.code).filter((i) => i !== "EN")],
  defaultLocale: "EN",
  localePrefix: "always", //as-needed
  localeDetection: true,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
