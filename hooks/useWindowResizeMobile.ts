"use client";

import { useCallback, useEffect, useState } from "react";

export const useWindowResizeMobile = (inerWidth: number = 575) => {
  const widthMobile = inerWidth;
  const [isMobile, setIsMobile] = useState(window.innerWidth < widthMobile);

  const windowResizeListener = useCallback(() => {
    setIsMobile(window.innerWidth < widthMobile);
  }, [widthMobile]);

  useEffect(() => {
    window.addEventListener("resize", windowResizeListener);

    return () => window.removeEventListener("resize", windowResizeListener);
  }, [widthMobile, windowResizeListener]);

  return [isMobile];
};
