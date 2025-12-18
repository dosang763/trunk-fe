"use client";

import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { IContentContent } from "@/services/content/ContentService.type";
import { useCallback } from "react";

export function useSelectImageByMode() {
  const [isMdDown] = useWindowResizeMobile(1025);

  const selectOnlyMobileImage = useCallback(
    (sources: {
      imageMobile: string;
      imageMobileNonAdult: string;
      isAdult: boolean;
    }): string | "" => {
      const { imageMobile, imageMobileNonAdult, isAdult } = sources;

      if (isAdult) {
        return imageMobile || imageMobileNonAdult || "";
      }

      return imageMobileNonAdult || imageMobile || "";
    },
    []
  );

  const selectOnlyPcImage = useCallback(
    (sources: {
      imagePc: string;
      imagePcNonAdult: string;
      isAdult: boolean;
    }): string | "" => {
      const { imagePc, imagePcNonAdult, isAdult } = sources;

      if (isAdult) {
        return imagePc || imagePcNonAdult || "";
      }

      return imagePcNonAdult || imagePc || "";
    },
    []
  );

  const selectResponsiveImage = useCallback(
    (sources: {
      imagePc: string;
      imagePcNonAdult: string;
      imageMobile: string;
      imageMobileNonAdult: string;
      isAdult: boolean;
    }): string | "" => {
      if (isMdDown) {
        return selectOnlyMobileImage(sources) || "";
      }
      return selectOnlyPcImage(sources) || "";
    },
    [isMdDown, selectOnlyMobileImage, selectOnlyPcImage]
  );

  return { selectOnlyMobileImage, selectOnlyPcImage, selectResponsiveImage };
}
