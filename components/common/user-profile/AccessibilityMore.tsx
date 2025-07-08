import Bell24Icon from "@/public/icons/bell24.svg";
import Moon24Icon from "@/public/icons/moon24.svg";

import MenuItem from "./MenuItem";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { IFilterOption } from "../modals/FilterOptionByModal";
import useAccessibility from "@/hooks/useAccessibility";

const themeList: IFilterOption[] = [
  {
    id: 1,
    label: "Light",
    value: "Light",
    name: "language",
  },
  {
    id: 2,
    label: "Dark",
    value: "Dark",
    name: "language",
  },
  {
    id: 3,
    label: "System Theme",
    value: "System Theme",
    name: "language",
  },
];

const AccessibilityMore = () => {
  const dispatch = useAppDispatch();
  const { setIsExpandQuickPanel } = useAccessibility();
  const onHandleClickTheme = () => {
    setIsExpandQuickPanel();
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/filter-option-by",
        propsState: {
          title: "Theme",
          list: themeList,
          defaultChecked: "Light",
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
        },
      })
    );
  };
  return (
    <div className="flex flex-col gap-2.5 mb-5">
      <MenuItem title="Notifications" icon={<Bell24Icon />} />
      <MenuItem
        title="Theme"
        icon={<Moon24Icon />}
        onHandleClick={onHandleClickTheme}
      />
    </div>
  );
};

export default AccessibilityMore;
