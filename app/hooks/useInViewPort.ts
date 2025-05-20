import { useEffect, useState } from "react";

export const useInViewPort = (htmlElement: HTMLElement | null, handleCallBack: () => void) => {
  const [entry, setEntry] = useState<IntersectionObserverEntry>();

  const isInViewPort = (element: IntersectionObserverEntry) => {
    const bounding = element.boundingClientRect;
    if (
      bounding.bottom >= 0 &&
      bounding.left >= 0 &&
      bounding.right <= (window.innerWidth || document.documentElement.clientWidth) &&
      bounding.top <= (window.innerHeight || document.documentElement.clientHeight)
    ) {
      return true;
    } else {
      return false;
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (isInViewPort(entry)) {
        setEntry(entry);
        if (entry.isIntersecting) {
          handleCallBack();
        }
      }
    });

    if (htmlElement) {
      observer.observe(htmlElement);
    }
    return () => {
      if (htmlElement) {
        observer.unobserve(htmlElement);
      }
    };
  }, [handleCallBack, htmlElement]);

  return [entry];
};
