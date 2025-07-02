"use client";

import { useCallback, useEffect, useState } from "react";

export const useGlobalContainer = (): HTMLElement | undefined => {
  const [container, setContainer] = useState<HTMLElement>();

  const getContainer = useCallback(() => document.body, []);

  useEffect(() => {
    setContainer(getContainer());
  }, [getContainer]);

  return container;
};
