"use client";
import { useEffect } from "react";

export default function DisableZoom() {
  useEffect(() => {
    // 1️⃣ Chặn gesture zoom (với độ ưu tiên cao hơn)
    const handleGesture = (e: Event) => {
      e.preventDefault();
      (document.body.style as any).zoom = "reset";
    };

    // 2️⃣ Chặn pinch (touchmove 2 ngón)
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };

    // 3️⃣ Chặn double-tap zoom
    let lastTouchEnd = 0;
    const handleDoubleTap = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) e.preventDefault();
      lastTouchEnd = now;
    };

    // 4️⃣ Chặn ctrl+wheel zoom
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) e.preventDefault();
    };

    // Gắn listener mạnh hơn (capture phase)
    window.addEventListener("gesturestart", handleGesture, {
      passive: false,
      capture: true,
    });
    window.addEventListener("gesturechange", handleGesture, {
      passive: false,
      capture: true,
    });
    window.addEventListener("gestureend", handleGesture, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchmove", handleTouchMove, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchend", handleDoubleTap, {
      passive: false,
      capture: true,
    });
    window.addEventListener("wheel", handleWheel, {
      passive: false,
      capture: true,
    });

    // 5️⃣ "Reset zoom" trick trên iOS — ép scale = 1 mỗi frame
    const preventZoom = () => {
      document.documentElement.style.transform = "scale(1)";
      document.documentElement.style.transformOrigin = "0 0";
    };
    const interval = setInterval(preventZoom, 100);

    return () => {
      clearInterval(interval);
      window.removeEventListener("gesturestart", handleGesture, true);
      window.removeEventListener("gesturechange", handleGesture, true);
      window.removeEventListener("gestureend", handleGesture, true);
      window.removeEventListener("touchmove", handleTouchMove, true);
      window.removeEventListener("touchend", handleDoubleTap, true);
      window.removeEventListener("wheel", handleWheel, true);
    };
  }, []);

  return null;
}
