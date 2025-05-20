import classNames from "classnames";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import AppContext from "../../contexts/AppContext";
import { accessibilityActions } from "../../features/accessibility/accessibilitySlice";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import Modal from "../bases/Modal";

export interface IReasonsBanModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    reasons: string;
  };
}

const ReasonsBanModal = ({ container, propsState }: IReasonsBanModalProps) => {
  const dispatch = useAppDispatch();
  const { reasons } = propsState;
  const { lang } = useContext(AppContext).state;

  const handleClosePopup = useCallback(() => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.error);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.message);
    dispatch(modalSliceActions.clearAll());
    dispatch(accessibilityActions.toggleSanction(false));
  }, [dispatch]);

  return (
    <Modal onCloseHandler={handleClosePopup} container={container} className="overflow-hidden">
      <div className="w-fit min-w-[240px] lg:w-modal">
        <div
          className={classNames(
            "text-[21px] lg:text-[28px] font-bold dark:text-white pb-3 lg:pb-0",
            "mb-3 border-b border-b-[#171717]/10 dark:border-b-white/10",
          )}
        >
          {lang["title/account-banned"]}
        </div>
        <div className="text-[#171717] text-center dark:text-white/70 break-words">
          {`"${reasons}"`}
        </div>
      </div>
    </Modal>
  );
};

export default ReasonsBanModal;
