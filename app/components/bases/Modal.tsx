import ReactDOM from "react-dom";
import cn from "classnames";
import CloseIcon from "../icons/CloseIcon";
import { useCallback, useEffect } from "react";
import { useAppDispatch } from "../../hooks/common";
import { modalSliceActions } from "../../features/modal/modal";

type Props = {
  children: React.ReactNode;
  className?: string;
  container: HTMLElement;
  bCloseBtn?: boolean;
  bBlockClickBGCloseModal?: boolean;
  onCloseHandler?: () => void;
};
export default function Modal({
  children,
  className,
  container,
  bCloseBtn = true,
  bBlockClickBGCloseModal,
  onCloseHandler,
}: Props): React.ReactElement {
  const dispatch = useAppDispatch();

  const handleOnCloseBtnClicked = useCallback(() => {
    onCloseHandler && onCloseHandler();
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch, onCloseHandler]);

  const handleClickBackground = useCallback(() => {
    if (bBlockClickBGCloseModal) return;
    handleOnCloseBtnClicked();
  }, [handleOnCloseBtnClicked, bBlockClickBGCloseModal]);

  const renderCloseBtn = useCallback(() => {
    if (!bCloseBtn) return;

    return (
      <div
        onClick={handleOnCloseBtnClicked}
        className={cn(
          "absolute top-5 right-5 z-10",
          "w-[30px] h-[30px] rounded-[8px]",
          "flex items-center justify-center cursor-pointer",
          "bg-Fills-Tertiary dark:bg-Dark-Fills-Tertiary",
        )}
      >
        <CloseIcon className="fill-Label-Secondary dark:fill-Dark-Label-Secondary w-[10.5px] h-[10.5px]" />
      </div>
    );
  }, [bCloseBtn, handleOnCloseBtnClicked]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return ReactDOM.createPortal(
    <div className="fixed top-0 left-0 bottom-0 right-0 z-50 flex justify-center items-center">
      <div
        onClick={handleClickBackground}
        className="absolute top-0 left-0 bottom-0 right-0 bg-modal-backdrop/70"
      ></div>
      <div
        className={cn(
          "flex flex-col items-start relative mx-6 p-6 bg-BG-Primary dark:bg-Dark-BG-Primary rounded-2xl max-h-[80vh] overflow-auto lg:max-h-full ",
          className,
        )}
      >
        {renderCloseBtn()}
        {children}
      </div>
    </div>,
    container,
  );
}
