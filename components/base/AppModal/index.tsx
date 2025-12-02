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
  cssBg?: string;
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
  cssBg,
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
      // ✅ Lock body scroll but preserve the scroll position
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
    } else {
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.classList.add("overflow-hidden");
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    // ✅ Fix when the keyboard appears on mobile
    const handleResize = () => {
      document.body.style.height = `${window.innerHeight}px`;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (isMobile) {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        document.body.style.height = "";
        window.scrollTo(0, scrollY);
      } else {
        document.body.classList.remove("overflow-hidden");
        document.body.style.paddingRight = "";
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile]);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return ReactDOM.createPortal(
    <div
      className={classNames(
        "fixed top-0 left-0 bottom-0 right-0 z-50 flex justify-center items-center transition-all duration-300 ease-in-out w-[100vw] h-[100vh]",
        "overflow-y-auto",
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div
        onClick={handleClickBackground}
        className={classNames(
          "absolute top-0 left-0 bottom-0 right-0 bg-black/40",
          cssBg
        )}
      ></div>

      <div
        className={cn(
          "flex flex-col items-start relative mx-6 bg-white dark:bg-primary2 rounded-[20px] border-[1px] border-neutral-gray8/16 box-shadow-[0px_0px_40px_0px_#0000004D]",
          "max-h-[80vh] overflow-y-auto lg:max-h-full lg:rounded-[20px]",
          "px-[20px] py-[30px] lg:px-[40px] lg:py-[30px]",
          visible ? "scale-100" : "scale-95",
          className,
          cssWelcome
        )}
        style={{
          WebkitOverflowScrolling: "touch",
          touchAction: "pan-y",
        }}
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
