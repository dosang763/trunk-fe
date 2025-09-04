"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
// import { useLocalizedPath } from "./useLocalizedPath";

export function useIsActiveLink({
  to,
  exact = false,
}: {
  to: string;
  exact?: boolean;
}): boolean {
  // const pathname = useLocalizedPath();
  const pathname = usePathname();

  const normalizedPath = useMemo(
    () => pathname.split("?")[0]?.replace(/\/$/, "") || "",
    [pathname]
  );
  console.log(normalizedPath, "normalizedPath");
  const normalizedTo = to.replace(/\/$/, "");
  console.log(normalizedTo, "normalizedTo");

  const isActive = useMemo(() => {
    return exact
      ? normalizedPath.includes(normalizedTo)
      : normalizedPath === normalizedTo;
  }, [normalizedPath, normalizedTo, exact]);

  return isActive;
}
