import React, { useEffect, useState } from "react";

interface CountdownProps {
  seconds: number;
  startTime?: number; // timestamp in ms
  className?: string;
  onFinish?: () => void;
}

const AppCountdown = ({
  seconds,
  startTime,
  className,
  onFinish,
}: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState(seconds); // in seconds

  useEffect(() => {
    const start = startTime
      ? Math.floor(startTime / 1000)
      : Math.floor(Date.now() / 1000);
    const end = start + seconds;

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const remaining = end - now;

      if (remaining <= 0) {
        clearInterval(interval);
        setTimeLeft(0);
        onFinish?.();
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [onFinish, seconds, startTime]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return <span className={className}>{formatTime(timeLeft)}</span>;
};

export default AppCountdown;
