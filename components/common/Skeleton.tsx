import { TIMER_SKELETON } from "@/constants/const";
import classNames from "classnames";
import { PropsWithChildren, useEffect, useRef, useState } from "react";

interface ISkeletonProps {
  className?: React.HTMLAttributes<unknown>["className"];
  loading?: boolean;
  items?: React.ReactNode;
  time?: number;
}

const Skeleton = ({
  children,
  className,
  loading = true,
  items,
  time = TIMER_SKELETON,
}: PropsWithChildren<ISkeletonProps>) => {
  const [loadingState, setLoadingState] = useState<boolean>(loading || true);
  const timer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (loading) {
      setLoadingState(true);
      return;
    }

    timer.current = setTimeout(() => setLoadingState(false), time);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [loading, time]);

  if (!loadingState) return children ?? null;

  return (
    <div className={classNames("animate-pulse", className)}>
      {items ?? <div className="h-[14px] rounded-[20px] bg-skeleton"></div>}
    </div>
  );
};

export default Skeleton;
