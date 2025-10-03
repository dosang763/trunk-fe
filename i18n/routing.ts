import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import locales from "../locales.json";

export const routing = defineRouting({
  locales: [
    "en",
    // ...new Set(
    //   locales
    //     .map((i) => i.code.toLowerCase().replace(/_/g, "-"))
    //     .filter((i) => i !== "en")
    // ),
  ],
  defaultLocale: "en",
  localePrefix: "always", //as-needed
  localeDetection: true,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
