"use client";

import Search24Icon from "@/public/icons/search1.svg";
import Search18Icon from "@/public/icons/search18.svg";

import AppButton from "@/components/base/AppButton";
import AppCheckbox from "@/components/base/AppCheckbox";
import AppInput from "@/components/base/AppInput";
import classNames from "classnames";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { SORT_BY } from "@/constants/enum";
import { sortByList } from "./helper";
import { useMemo } from "react";
import { contentActions } from "@/stores/content/contentSlice";
import { useTranslations } from "next-intl";

interface FilterLibraryProps {
  isChecked?: boolean;
  isEditLibrary?: boolean;
  totalSelected?: number;
  total?: number;
  setIsEditLibrary?: (value: boolean) => void;
  onHandleCheckAll?: (value: boolean) => void;
  onHandleCancel?: () => void;
  onHandleDelete?: () => void;
  onHandleEditLibrary?: () => void;
  searchTitle?: string;
  onSearchChange?: (value: string) => void;
}

const FilterLibrary = ({
  isChecked,
  isEditLibrary,
  totalSelected = 0,
  total = 0,
  onHandleCheckAll,
  onHandleCancel,
  onHandleDelete,
  onHandleEditLibrary,
  searchTitle = "",
  onSearchChange,
}: FilterLibraryProps) => {
  const dispatch = useAppDispatch();
  const { sortBy } = useAppSelector((state) => state.content);
  const t = useTranslations("common");
  const sortName = useMemo(
    () => sortByList.find((i) => i.value === sortBy)?.label,
    [sortBy]
  );

  const onHandleClickSortBy = () => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/filter-option-by",
        propsState: {
          title: t("sort-by"),
          list: sortByList,
          checked: sortBy,
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: (value: string) => {
            dispatch(contentActions.setSortBy(value as SORT_BY));
            dispatch(modalSliceActions.shiftFromQueue());
          },
        },
      })
    );
  };
  return (
    <>
      {isEditLibrary ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1 mt-3.5 gap-2.5">
          <div className="flex flex-row items-center gap-3.5">
            <AppCheckbox
              className=""
              size="l"
              checked={isChecked}
              onChange={(e) => {
                onHandleCheckAll?.(e.target.checked);
              }}
            />
            <div className="inline-block">
              <span
                className={classNames(
                  "text-base leading-[22px] font-bold text-primary2 dark:text-white",
                  {
                    "!text-error": Number(totalSelected) > 0,
                  }
                )}
              >
                {totalSelected}
              </span>
              <span className="inline ml-1 text-secondary/60 dark:text-neutral-gray8/60 text-base">
                Title Selected
              </span>
            </div>
          </div>
          <div className="flex flex-row gap-1">
            <AppButton
              variant="outlined"
              color="tertiary"
              size="s"
              className="w-[50%] sm:w-[124px] h-10 transition-none"
              onClick={onHandleCancel}
            >
              {t("button.cancel")}
            </AppButton>
            <AppButton
              variant="contained"
              color="primary"
              size="s"
              className="w-[50%] sm:w-[124px] h-10 transition-none  dark:disabled:text-neutral-gray8/30"
              onClick={onHandleDelete}
              disabled={totalSelected === 0}
            >
              Delete
            </AppButton>
          </div>
        </div>
      ) : (
        <div className="flex flex-row items-center justify-between py-1 mt-3.5">
          <div className="text-sm font-bold dark:text-white">All ({total})</div>
          <div className="flex flex-row gap-1">
            <AppInput
              variant="outlined"
              className=" max-h-[36px] bg-tertiary/8 ml-auto w-[42px] focus-within:w-full sm:max-w-full sm:w-full sm:focus-within:max-w-[300px] transition-all duration-100 ease-in-out overflow-hidden dark:bg-tertiary/18 dark:border-neutral-gray8/60 dark:text-white"
              classNamePrefixInput="not-sm:pl-2.5"
              classNameInput="max-h-[36px] dark:text-white"
              placeholder="Search Titles"
              value={searchTitle}
              onChange={(e) => onSearchChange?.(e.target.value)}
              renderPrefixInput={
                <>
                  <Search24Icon className="hidden sm:block text-secondary/60 dark:text-neutral-gray8/60" />
                  <Search18Icon className="block sm:hidden text-secondary/60 dark:text-neutral-gray8/60" />
                </>
              }
            />
            <AppButton
              variant="outlined"
              color="tertiary"
              size="s"
              className="min-w-[120px] transition-none justify-between!"
              onClick={onHandleClickSortBy}
            >
              <span className="dark:text-white">{sortName}</span>
              {/* <ArrowFillDown24Icon /> */}
            </AppButton>
            <AppButton
              variant="outlined"
              color="tertiary"
              size="s"
              className="min-w-[64px] transition-none"
              onClick={onHandleEditLibrary}
            >
              Edit
            </AppButton>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterLibrary;
