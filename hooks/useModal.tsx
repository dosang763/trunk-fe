import { TModalData } from "@/classes/modals";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useCallback } from "react";

const useModal = () => {
  const dispatch = useAppDispatch();
  const modalState = useAppSelector((state) => state.modal);
  const shift = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const openModal = useCallback(
    (data: TModalData) => {
      dispatch(modalSliceActions.addToQueue(data));
    },
    [dispatch]
  );
  return { ...modalState, shift, openModal };
};

export default useModal;
