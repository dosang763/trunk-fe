"use client";

import Globe1Icon from "@/public/icons/globe-01.svg";
import MenuItem from "./MenuItem";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { IFilterOption } from "../modals/FilterOptionByModal";
import useAccessibility from "@/hooks/useAccessibility";

const languageList: IFilterOption[] = [
  {
    id: 1,
    label: "English",
    value: "en",
    name: "language",
  },
  {
    id: 2,
    label: "Español",
    value: "es",
    name: "language",
  },
  {
    id: 3,
    label: "한국어",
    value: "한국어",
    name: "language",
  },
  {
    id: 4,
    label: "日本語",
    value: "日本語",
    name: "language",
  },
];

const LanguageSelect = () => {
  const dispatch = useAppDispatch();
  const { setIsExpandQuickPanel } = useAccessibility();

  const onHandleClick = () => {
    setIsExpandQuickPanel();
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/filter-option-by",
        propsState: {
          title: "Sort By",
          list: languageList,
          defaultChecked: "en",
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
        },
      })
    );
  };
  return (
    <MenuItem
      title="Language"
      icon={<Globe1Icon />}
      value="English"
      onHandleClick={onHandleClick}
    />
  );
};

export default LanguageSelect;
