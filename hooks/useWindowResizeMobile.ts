"use client";

import { useCallback, useEffect, useState } from "react";

export const useWindowResizeMobile = (innerWidth: number = 575) => {
  const widthMobile = innerWidth;
  const [isMobile, setIsMobile] = useState(false);

  const windowResizeListener = useCallback(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < widthMobile);
    }
  }, [widthMobile]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsMobile(window.innerWidth < widthMobile);

    window.addEventListener("resize", windowResizeListener);
    return () => window.removeEventListener("resize", windowResizeListener);
  }, [widthMobile, windowResizeListener]);

  return [isMobile] as const;
};
