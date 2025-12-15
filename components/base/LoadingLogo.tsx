"use client";

import { createPortal } from "react-dom";
import LogoLight from "@/public/logos/logo-detail-episode.svg";
import LogoDark from "@/public/logos/logo-detail-episode2-dark.svg";

type LoadingLogoProps = {
  className?: string;
};

const LoadingLogo = ({ className }: LoadingLogoProps) => {
  const overlay = (
    <div
      className={`fixed w-full h-full inset-0 z-[2147483647] top-0 left-0 bg-white dark:bg-primary2 flex items-center justify-center ${
        className || ""
      }`}
      aria-busy="true"
      aria-live="polite"
      role="status"
    >
      <div className="h-[45px] w-[130px] md:h-[63px] md:w-[180px]">
        <div className="block dark:hidden w-full h-full">
          <LogoLight
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          />
        </div>
        <div className="hidden dark:block w-full h-full">
          <LogoDark
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          />
        </div>
      </div>
    </div>
  );
  if (typeof document !== "undefined") {
    return createPortal(overlay, document.body);
  }
  return overlay;
};

export default LoadingLogo;
