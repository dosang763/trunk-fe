"use client";

import { useLayoutEffect, useState } from "react";

export const useWindowResize = (callback?: () => void) => {
  const [dimensions, setDimensions] = useState({
    height: 0,
    width: 0,
  });

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const updateDimensions = () => {
      setDimensions({
        height: window.innerHeight,
        width: window.innerWidth,
      });
      callback?.();
    };

    updateDimensions(); // Initial update
    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, [callback]);

  return dimensions;
};
