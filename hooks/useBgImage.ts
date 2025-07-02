import { RefObject, useCallback, useLayoutEffect, useState } from "react";

export const useHeightBaseOnWidth = (
  percent: number,
  refElement?: RefObject<HTMLElement | null>
) => {
  const [result, setResult] = useState(0);

  const calculateHeight = useCallback(() => {
    const { innerWidth } = window;
    const widthElement =
      refElement && refElement.current ? refElement.current.offsetWidth : "";

    const result = (
      (widthElement ? +widthElement : innerWidth) / percent
    ).toFixed(0);
    setResult(+result);
  }, [percent, refElement]);

  useLayoutEffect(() => {
    window.addEventListener("resize", calculateHeight);
    calculateHeight();
    return () => {
      window.removeEventListener("resize", calculateHeight);
    };
  }, [calculateHeight]);

  return [result];
};
