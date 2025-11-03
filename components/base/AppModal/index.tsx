"use client";

import CloseIcon from "@/public/icons/close.svg";
import ReactDOM from "react-dom";
import cn from "classnames";
import { useCallback, useEffect, useState } from "react";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import classNames from "classnames";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

type Props = {
  children: React.ReactNode;
  className?: string;
  container: HTMLElement;
  bCloseBtn?: boolean;
  bBlockClickBGCloseModal?: boolean;
  onCloseHandler?: () => void;
  classNameClose?: string;
  cssWelcome?: string;
};

export default function AppModal({
  children,
  className,
  container,
  bCloseBtn = true,
  bBlockClickBGCloseModal,
  onCloseHandler,
  classNameClose,
  cssWelcome,
}: Props): React.ReactElement {
  const dispatch = useAppDispatch();
  const [visible, setVisible] = useState(false);
  const isMobile = useWindowResizeMobile(768);

  const handleOnCloseBtnClicked = useCallback(() => {
    onCloseHandler?.();
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch, onCloseHandler]);

  const handleClickBackground = useCallback(() => {
    if (bBlockClickBGCloseModal) return;
    handleOnCloseBtnClicked();
  }, [handleOnCloseBtnClicked, bBlockClickBGCloseModal]);

  useEffect(() => {
    const scrollY = window.scrollY;

    if (isMobile) {
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
    } else {
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.classList.add("overflow-hidden");
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    return () => {
      if (isMobile) {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, scrollY);
      } else {
        document.body.classList.remove("overflow-hidden");
        document.body.style.paddingRight = "";
      }
    };
  }, [isMobile]);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return ReactDOM.createPortal(
    <div
      className={cn(
        "flex flex-col items-start relative mx-6 bg-white dark:bg-primary2 rounded-[20px]",
        "max-h-[80vh] overflow-y-auto",
        "lg:max-h-full lg:rounded-[20px] px-[20px] py-[30px] lg:px-[40px] lg:py-[30px]",
        visible ? "scale-100" : "scale-95",
        className,
        cssWelcome
      )}
      style={{
        WebkitOverflowScrolling: "touch",
        touchAction: "pan-y",
      }}
    >
      <div
        onClick={handleClickBackground}
        className="absolute top-0 left-0 bottom-0 right-0 bg-black/40"
      ></div>

      <div
        className={cn(
          "flex flex-col items-start relative mx-6 bg-white dark:bg-primary2 rounded-[20px] max-h-[80vh] overflow-auto lg:max-h-full lg:rounded-[20px] px-[20px] py-[30px] lg:px-[40px] lg:py-[30px]",
          visible ? "scale-100" : "scale-95",
          className,
          cssWelcome
        )}
        style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
      >
        {bCloseBtn && (
          <div
            onClick={handleOnCloseBtnClicked}
            className={cn(
              "absolute z-10 lg:top-[15px] lg:right-[15px] top-[10px] right-[10px]",
              "w-[30px] h-[30px] rounded-[8px]",
              "flex items-center justify-center cursor-pointer",
              "bg-tertiary/12 dark:bg-tertiary/24",
              classNameClose
            )}
          >
            <CloseIcon className="fill-Label-Secondary dark:text-neutral-gray8/60" />
          </div>
        )}
        {children}
      </div>
    </div>,
    container
  );
}
