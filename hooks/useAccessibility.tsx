import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useCallback } from "react";

const useAccessibility = () => {
  const dispatch = useAppDispatch();
  const accessibilityState = useAppSelector((state) => state.accessibility);

  const setIsExpandQuickPanel = useCallback(
    (data?: boolean) => {
      dispatch(accessibilityActions.setIsExpandQuickPanel(data));
    },
    [dispatch]
  );
  return { ...accessibilityState, setIsExpandQuickPanel };
};

export default useAccessibility;
