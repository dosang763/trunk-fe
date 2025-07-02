"use client";

import Modal, { TModalData } from "@/classes/modals";
import { JSX, useEffect, useState } from "react";
import { useGlobalContainer } from "./useGlobalContainer";

export const useModalQueue = (queue: Array<TModalData>): React.ReactNode => {
  const [modal, setModal] = useState<JSX.Element>();
  const container = useGlobalContainer();
  useEffect(() => {
    if (!container) return;
    const modalGenerator = Modal.generateFromQueue(queue, container);
    setModal(modalGenerator.next().value);
  }, [container, queue]);

  return modal;
};
