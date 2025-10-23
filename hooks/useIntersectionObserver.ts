import { useEffect, useRef, useState } from "react";

interface IUseIntersectionObserver {
  /**
   * Must wrapped in `useCallback`, only fetch data when `!loading` and `hasMore`
   * @returns undefined
   */
  loadMore?: () => void;
  /**
   * Whether there are more items to load. Observer will not trigger when false.
   */
  hasMore?: boolean;
  /**
   * Whether currently loading more items. Observer will not trigger when true.
   */
  isLoading?: boolean;
}

export const DEFAULT_THRESHOLD = 0;
export const DEFAULT_THRESHOLD_STRING = `${DEFAULT_THRESHOLD}px`;

const options: IntersectionObserverInit = {
  root: null,
  rootMargin: DEFAULT_THRESHOLD_STRING,
  threshold: 1,
};

export function useIntersectionObserver({
  loadMore,
  hasMore = true,
  isLoading = false,
}: IUseIntersectionObserver) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [stateEl, setEl] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current ? ref : { current: stateEl };

    const observer = new IntersectionObserver((observerEntry) => {
      if (
        observerEntry.length > 0 &&
        observerEntry[0]?.isIntersecting &&
        hasMore &&
        !isLoading
      ) {
        loadMore?.();
      }
    }, options);

    if (el.current) {
      observer.observe(el.current);
    } else {
      console.log("No element to observe");
    }

    return () => {
      if (el.current) observer.unobserve(el.current);
    };
  }, [loadMore, hasMore, isLoading, ref, stateEl]);

  return { ref, setEl };
}
