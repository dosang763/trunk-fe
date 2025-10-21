"use client";
import { useEffect } from "react";

export default function DisableZoom() {
  useEffect(() => {
    // Chặn pinch-zoom
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault();
      }
    };

    // Chặn gesture zoom riêng của Safari
    const handleGestureStart = (e: Event) => {
      e.preventDefault();
    };

    // Chặn double-tap zoom
    let lastTouchEnd = 0;
    const handleDoubleTap = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    };

    // Chặn zoom bằng wheel (trên Android hoặc desktop touchpad)
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) e.preventDefault();
    };

    window.addEventListener("touchmove", handleTouchMove, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchend", handleDoubleTap, {
      passive: false,
      capture: true,
    });
    window.addEventListener("gesturestart", handleGestureStart, {
      passive: false,
      capture: true,
    });
    window.addEventListener("wheel", handleWheel, {
      passive: false,
      capture: true,
    });

    return () => {
      window.removeEventListener("touchmove", handleTouchMove, true);
      window.removeEventListener("touchend", handleDoubleTap, true);
      window.removeEventListener("gesturestart", handleGestureStart, true);
      window.removeEventListener("wheel", handleWheel, true);
    };
  }, []);

  return null;
}
