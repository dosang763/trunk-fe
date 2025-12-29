"use client";

import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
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
        return imageMobile || "";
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
        return imagePc || "";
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

  const selectImageInfo = useCallback(
    (sources: {
      imagePc: string;
      imagePcNonAdult: string;
      imageMobile: string;
      imageMobileNonAdult: string;
      isAdult: boolean;
    }): string | "" => {
      const {
        imagePc,
        imagePcNonAdult,
        imageMobile,
        imageMobileNonAdult,
        isAdult,
      } = sources;

      if (isAdult) {
        return imageMobile || imagePc || "";
      }

      return (
        imageMobileNonAdult || imagePcNonAdult || imageMobile || imagePc || ""
      );
    },
    []
  );

  const selectThumbnailImage = useCallback(
    (
      sources: {
        thumbnail: string;
        thumbnailNonAdult: string;
      },
      isAdult: boolean
    ): string | "" => {
      const { thumbnail, thumbnailNonAdult } = sources;

      if (isAdult) {
        return thumbnail || "";
      }

      return thumbnailNonAdult || thumbnail || "";
    },
    []
  );

  const selectBannerImage = useCallback(
    (sources: {
      mainBanner: string;
      imagePc: string;
      imageMobile: string;
      mainBannerNonAdult: string;
      imagePcNonAdult: string;
      imageMobileNonAdult: string;
      isAdult: boolean;
    }): string | "" => {
      const {
        mainBanner,
        imagePc,
        imageMobile,
        mainBannerNonAdult,
        imageMobileNonAdult,
        imagePcNonAdult,
        isAdult,
      } = sources;

      if (isAdult) {
        return mainBanner || imagePc || imageMobile || "";
      }

      return (
        mainBannerNonAdult ||
        imagePcNonAdult ||
        imageMobileNonAdult ||
        mainBanner ||
        imagePc ||
        imageMobile ||
        ""
      );
    },
    []
  );

  return {
    selectOnlyMobileImage,
    selectOnlyPcImage,
    selectResponsiveImage,
    selectImageInfo,
    selectThumbnailImage,
    selectBannerImage,
  };
}
